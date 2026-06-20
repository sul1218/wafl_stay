/* eslint-disable react-hooks/exhaustive-deps */
import React, {useState, useRef, useEffect} from 'react';
import {
  ImageBackground,
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  FlatList,
  PermissionsAndroid,
  Platform,
  Alert,
  BackHandler,
  Modal,
  StatusBar,
} from 'react-native';
import _ from 'lodash';
import Geolocation from '@react-native-community/geolocation';
import {resetAllPersistedStates} from '../../utils/resetPersistedStates';
import layoutStyles from '../../assets/styles/layout';
import buttonStyles from '../../assets/styles/button';
import formStyles from '../../assets/styles/form';
import textStyles from '../../assets/styles/text';
import mainStyles from '../../assets/styles/main';
import {useTranslation} from 'react-i18next';
import {useSelector, useDispatch} from 'react-redux';

import FeedList from '../Feed/_feedList';
import RecentViewedHotels from './components/recentViewedHotels';
import RecentReserve from '../../screen/main/_recentReserve';
import FooterPage from '../../screen/inc/FooterPage';
import ButtonTop from '../../components/Inc/ButtonTop';
import commonStyles from '../../assets/styles/common';
import {mainPageCreators} from './redux/mainPage.action';
import {hotelSearchCreators} from '../Search/redux/hotelSearch.action';
import FastImage from 'react-native-fast-image';
import {LANGUAGES} from '../../config/constants/utilities';
import ModalComponent from '../../components/Inc/Modal';
import ButtonComponent from '../../components/Inc/ButtonComponent';
import {getUniqueId} from '../Search/utils';
import {feedCreators} from '../Feed/redux/feed.action';
import {loginCreators} from '../Member/Login/redux/login.action';
import {PushData} from './enums';
import EmptyComponent from '../../components/Inc/EmptyComponent';
import {myPageCreators} from '../Mypage/redux/myPage.action';
import Location from '../Search/Location';
import BestHotelLoader from '../../components/skeltonLoaders/bestHotelLoader';
import {NumbersWithCommas} from '../../utils/functions';
import BestRatedHotels from './components/bestRatedHotels';
import RecommandedHotels from './components/recommendedHotels';
import PopularFeedsLoader from '../../components/skeltonLoaders/popularFeedsLoader';
import OnGoingEvents from './components/onGoingEvents';

const MainPage = ({navigation}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [currentLongitude, setCurrentLongitude] = useState('');
  const [currentLatitude, setCurrentLatitude] = useState('');
  const [locationStatus, setLocationStatus] = useState('');
  const [searchText, setSearchText] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [notificationVisible, setNotificationVisible] = useState(false);
  const [locationVisible, setLocationVisible] = useState(false);
  const fnOpenModal = () => {
    if (!modalVisible) {
      setModalVisible(true);
    } else {
      setModalVisible(false);
    }
  };
  const {loginUser, userDetails} = useSelector(state => state.user);
  const {recentHotels, topHotel} = useSelector(state => state.mainPage);
  const {feedList} = useSelector(state => state.feedStates);
  const {feedListLoading, recommedHotelsLoading, bestRatedHotelsLoading} =
    useSelector(state => state?.loadingStates);

  const dispatch = useDispatch();
  const {t, i18n} = useTranslation();
  const selectedLanguageCode = i18n.language;
  const setLanguage = code => {
    return i18n.changeLanguage(code);
  };

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => true,
    );
    return () => backHandler.remove();
  }, []);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      dispatch(feedCreators.emptyFeedView());
      dispatch(
        feedCreators.bestFeeds({
          data: {
            per_page: 10,
            curr_pgae: 1,
            sort_by: 'best',
            lang: selectedLanguageCode,
          },
        }),
      );
      dispatch(mainPageCreators.topHotel({lang: selectedLanguageCode}));
      getMyList('RV10');
      handleDispatch();
    });

    return unsubscribe;
  }, [navigation]);

  const handleDispatch = async () => {
    try {
      const uniqueId = await getUniqueId();

      dispatch(
        mainPageCreators.recentHotels({
          device_id: uniqueId,
          lang: selectedLanguageCode,
        }),
      );
    } catch (error) {
      console.log('Error:', error);
      // Handle the error
    }
  };

  const SearchHistoryDispatch = async () => {
    setLocationVisible(true);
    try {
      const uniqueId = await getUniqueId();
      dispatch(
        hotelSearchCreators.autoSearchHistory({
          lang: selectedLanguageCode,
          device_id: uniqueId,
        }),
      );
    } catch (error) {
      console.log('Error:', error);
      // Handle the error
    }
  };
  useEffect(() => {
    loginUser?.accessToken ? dispatch(loginCreators.userInfo()) : null;
  }, [loginUser]);

  useEffect(() => {
    const requestLocationPermission = async () => {
      if (Platform.OS === 'ios') {
        getOneTimeLocation();
        subscribeLocationLocation();
      } else {
        try {
          const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
            {
              title: t('common:locationAccessRequired'),
              message: t('common:appRequiredAccessYourLocation'),
            },
          );
          if (granted === PermissionsAndroid.RESULTS.GRANTED) {
            //To Check, If Permission is granted
            getOneTimeLocation();
            subscribeLocationLocation();
          } else {
            setLocationStatus(t('common:locationPermissionDenied'));
          }
        } catch (err) {
          console.warn('err', err);
        }
      }
    };
    requestLocationPermission();
    return () => {
      Geolocation.clearWatch(watchID);
    };
  }, []);
  const getOneTimeLocation = () => {
    setLocationStatus(t('common:gettingLocation'));
    Geolocation.getCurrentPosition(
      //Will give you the current location
      position => {
        setLocationStatus('');

        //getting the Longitude from the location json
        const currentLongitude = JSON.stringify(position.coords.longitude);

        //getting the Latitude from the location json
        const currentLatitude = JSON.stringify(position.coords.latitude);

        //Setting Longitude state
        setCurrentLongitude(currentLongitude);

        //Setting Longitude state
        setCurrentLatitude(currentLatitude);
      },
      error => {
        setLocationStatus(error.message);
      },
      {
        enableHighAccuracy: false,
        timeout: 30000,
        maximumAge: 1000,
      },
    );
  };

  const subscribeLocationLocation = () => {
    watchID = Geolocation.watchPosition(
      position => {
        //Will give you the location on location change

        setLocationStatus('');

        //getting the Longitude from the location json
        const currentLongitude = JSON.stringify(position.coords.longitude);

        //getting the Latitude from the location json
        const currentLatitude = JSON.stringify(position.coords.latitude);

        //Setting Longitude state
        setCurrentLongitude(currentLongitude);

        //Setting Latitude state
        setCurrentLatitude(currentLatitude);
      },
      error => {
        setLocationStatus(error.message);
      },
      {
        enableHighAccuracy: false,
        maximumAge: 1000,
      },
    );
  };

  const handleSearch = async item => {
    if (!item?.point_type && !currentLatitude && !currentLongitude) {
      Alert.alert(
        ' ',
        t('common:allowLocationToApp'),
        [
          {
            text: 'ok',
            onPress: () => {},
            style: 'cancel',
          },
        ],
        {
          cancelable: false,
        },
      );
    } else {
      navigation.navigate('HList', {
        currentLatitude: currentLatitude,
        currentLongitude: currentLongitude,
      });

      setSearchText('');
    }
  };

  const data = [
    {label: t('common:byPopularity'), value: '0'},
    {label: t('common:recentlyRegistered'), value: '1'},
    {label: t('common:byHotelPrice'), value: '2'},
  ];

  const screenWidth = Math.round(Dimensions.get('window').width);
  const height = Math.round(Dimensions.get('window').height);
  const scrollRef = useRef(); // Create scrollRef constant
  const scrollTop = () => {
    scrollRef.current.scrollTo({
      x: 0, // Required
      y: 0, // Required
      animated: true,
    });
  };

  const getMyList = value => {
    dispatch(
      myPageCreators.bookingList({
        data: {
          list_type: value,
          start_date: '2023-01-01',
          end_date: '2023-01-31',
        },
      }),
    );
  };

  const {bookingLists} = useSelector(state => state.userPage);

  // StatusBar.setBackgroundColor(route?.name === "Main" ? "transparent" : "#000");

  if (Platform.OS === 'android') {
    StatusBar.setBackgroundColor('#000');
    // StatusBar.setTranslucent(false);
    StatusBar.setBarStyle('light-content');
  }

  return (
    <SafeAreaView style={[layoutStyles.container, layoutStyles.containerBlack]}>
      <StatusBar
        translucent={false}
        backgroundColor={'#000'}
        barStyle={'light-content'}
      />
      <View style={[layoutStyles.container, mainStyles.bg]}>
        {/*TopMenu*/}
        <View style={mainStyles.gnb}>
          <TouchableOpacity
            onPress={() => navigation.navigate('MenuScreen')}
            route={'MenuScreen'}>
            <FastImage
              source={require('../../assets/img/btn_menu.png')}
              style={mainStyles.btnBarIcon}
            />
          </TouchableOpacity>
          <FastImage
            source={require('../../assets/img/logo.png')}
            style={mainStyles.logo}
          />
          <TouchableOpacity
            style={mainStyles.push}
            onPress={() =>
              loginUser?.accessToken
                ? navigation.navigate('Push')
                : setNotificationVisible(true)
            }>
            <FastImage
              source={require('../../assets/img/menu_push.png')}
              style={mainStyles.iconPush}
            />
            <View style={commonStyles.pushNum}>
              <Text style={commonStyles.pushNumTxt}>{PushData?.length}</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity style={mainStyles.lang} onPress={fnOpenModal}>
            <FastImage
              source={require('../../assets/img/icon_lang.png')}
              style={mainStyles.iconLang}
            />
            {(modalVisible && (
              <FastImage
                source={require('../../assets/img/icon_arrow_right_white.png')}
                style={[mainStyles.iconArrow, mainStyles.iconArrowUP]}
              />
            )) || (
              <FastImage
                source={require('../../assets/img/icon_arrow_right_white.png')}
                style={[mainStyles.iconArrow, mainStyles.iconArrowDown]}
              />
            )}
          </TouchableOpacity>
        </View>
        {/*alert 알럿 */}
        {modalVisible && (
          <View
            style={mainStyles.modalLang}
            modalVisible={modalVisible}
            setModalVisible={setModalVisible}>
            <View>
              {LANGUAGES(t).map(lan => {
                return (
                  <TouchableOpacity
                    disabled={lan?.code === selectedLanguageCode ? true : false}
                    key={lan?.code}
                    onPress={() => {
                      setModalVisible(false);
                      setLanguage(lan?.code);
                    }}
                    style={mainStyles.btnLang}>
                    <Text
                      style={[
                        mainStyles.txtLang,
                        lan?.code === selectedLanguageCode
                          ? mainStyles.langTxtIsActive
                          : null,
                      ]}>
                      {lan?.label}
                    </Text>
                    <View
                      style={
                        lan?.code === selectedLanguageCode
                          ? mainStyles.icoLang
                          : null
                      }
                    />
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        )}
        <ScrollView
          ref={scrollRef}
          showsVerticalScrollIndicator={false}
          style={mainStyles.mainTop}
          contentContainerStyle={{paddingBottom: 100}}>
          {/* Visual */}
          <View style={mainStyles.visualWrap}>
            <ImageBackground
              source={require('../../assets/img/main_visual.png')}
              style={mainStyles.visualImg}>
              <View style={[mainStyles.visualBox]}>
                {/*search bar*/}
                <View>
                  <TouchableOpacity
                    onPress={() => SearchHistoryDispatch()}
                    style={mainStyles.searchArea}>
                    <Text style={{color: '#fff', fontSize: 12}}>
                      {t('common:enterTravelDestination')}
                    </Text>
                  </TouchableOpacity>
                  {locationStatus !== '' ? (
                    <View style={layoutStyles.margins}>
                      <Text
                        style={[
                          formStyles.textInputComment,
                          textStyles.alertRed,
                        ]}>
                        {locationStatus}
                      </Text>
                    </View>
                  ) : null}
                </View>
                {showSearch ? (
                  ''
                ) : (
                  <View style={mainStyles.visualTextWrap}>
                    <Text style={mainStyles.visualText}>
                      {t('common:visualTitle1')}
                    </Text>
                    <Text style={mainStyles.visualText}>
                      {t('common:visualTitle2')}
                    </Text>
                    <Text style={mainStyles.visualText}>
                      {t('common:visualTitle3')}
                    </Text>
                  </View>
                )}
              </View>
              {showSearch ? null : (
                <View style={mainStyles.topHotelWrap}>
                  <View style={mainStyles?.topHotels}>
                    <FlatList
                      data={topHotel?.dataList}
                      showsHorizontalScrollIndicator={false}
                      pagingEnabled
                      horizontal
                      renderItem={({item}) => {
                        const truncateText = (text, maxWords) => {
                          const words = text.split(' ');
                          if (words.length > maxWords) {
                            return words.slice(0, maxWords).join(' ') + '...';
                          }
                          return text;
                        };
                        const originalText = item?.hotel_name;
                        const maxWords = 3;
                        const truncatedText = truncateText(
                          originalText,
                          maxWords,
                        );
                        return (
                          <TouchableOpacity
                            onPress={() =>
                              navigation.navigate('HDetail', {
                                hotel_id: item?.hotel_id,
                              })
                            }
                            style={[
                              mainStyles.imgContainer,
                              {
                                width: (screenWidth / 100) * 55,
                              },
                            ]}>
                            <FastImage
                              source={{uri: item.hotel_thumb}}
                              style={mainStyles.thumbCircle}
                            />
                            <View style={mainStyles.hotelInfo}>
                              <Text
                                style={mainStyles.hotelName}
                                numberOfLines={1}
                                ellipsizeMode="clip">
                                {truncatedText}
                              </Text>
                              <Text style={mainStyles.hotelPrice}>
                                {NumbersWithCommas(item.hotel_tot_amt)}
                                {t('common:currency')}
                              </Text>
                            </View>
                          </TouchableOpacity>
                        );
                      }}
                    />
                  </View>
                </View>
              )}
            </ImageBackground>
          </View>
          {/* Login, Menu */}
          <View style={[mainStyles.loginWrap]}>
            <View style={mainStyles.loginBox}>
              <Text style={mainStyles.loginTxt}>{t('common:hello')}</Text>
              <Text style={mainStyles.loginTxt}>
                <Text style={mainStyles.loginTxtBold}>
                  {userDetails?.first_name
                    ? userDetails?.first_name
                    : t('common:login')}
                </Text>
              </Text>
              <Text style={mainStyles.loginTxt}>
                {userDetails?.user_name
                  ? t('common:welcomeWafleStay')
                  : t('common:pleaseUseTheService')}
              </Text>

              <TouchableOpacity
                onPress={() => {
                  loginUser?.accessToken
                    ? resetAllPersistedStates(dispatch, navigation)
                    : navigation.navigate('Login');
                }}
                style={mainStyles.btnLogin}>
                <Text style={mainStyles.btnLoginTxt}>
                  {loginUser?.accessToken
                    ? t('common:logOut')
                    : t('common:login')}
                </Text>
              </TouchableOpacity>
            </View>
            <View style={mainStyles.menuList}>
              <TouchableOpacity
                onPress={() => handleSearch()}
                style={mainStyles.menuItem}>
                <FastImage
                  source={require('../../assets/img/icon_menu_hotel.png')}
                  style={mainStyles.iconMenu}
                />

                <Text style={mainStyles.menuTxt}>
                  {t('common:hotelReservation')}
                </Text>
              </TouchableOpacity>
              {/* 해외여행*/}
              <TouchableOpacity
                style={mainStyles.menuItem}
                onPress={() => navigation.navigate('OverseasList')}>
                <FastImage
                  source={require('../../assets/img/icon_menu_flight.png')}
                  style={mainStyles.iconMenu}
                />
                <Text style={mainStyles.menuTxt}>
                  {t('common:travelPackage')}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={mainStyles.menuItem}
                onPress={() => navigation.navigate('RecommendList')} //임시로 MD 추천으로 스크롤 - Alex
              >
                <FastImage
                  source={require('../../assets/img/icon_menu_recommend.png')}
                  style={mainStyles.iconMenu}
                />
                <Text style={mainStyles.menuTxt}>
                  {t('common:recommandedTour')}
                </Text>
              </TouchableOpacity>
              {/* Golf Trip */}
              <TouchableOpacity
                style={mainStyles.menuItem}
                onPress={() => Alert.alert('준비 중 입니다.')}>
                <FastImage
                  source={require('../../assets/img/icon_menu_special.png')}
                  style={mainStyles.iconMenu}
                />
                <Text style={mainStyles.menuTxt}>{t('common:golfTrip')}</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() =>
                  loginUser?.accessToken
                    ? navigation.navigate('ReservationTab')
                    : navigation.navigate('VisitPlanNm')
                }
                // onPress={() => navigation.navigate('Tab3', {screen : 'VisitPlanNm'})}
                style={mainStyles.menuItem}>
                <FastImage
                  source={require('../../assets/img/icon_menu_reservation.png')}
                  style={mainStyles.iconMenu}
                />
                <Text style={mainStyles.menuTxt}>
                  {t('common:reservationConfirm')}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={mainStyles.menuItem}
                onPress={() => navigation.navigate('NoticeList', 'Main')}>
                {/* Old : EventList */}
                <FastImage
                  source={require('../../assets/img/icon_menu_notice.png')}
                  style={mainStyles.iconMenu}
                />
                <Text style={mainStyles.menuTxt}>{t('common:news')}</Text>
              </TouchableOpacity>
            </View>
          </View>
          {/* Recent viewed hotel */}
          <View style={mainStyles.mainContWrap}>
            <View style={mainStyles.titBox}>
              <Text style={mainStyles.tit}>
                {t('common:recentlyViewedHotels')}
              </Text>
            </View>
            <View>
              <FlatList
                data={recentHotels}
                horizontal
                showsHorizontalScrollIndicator={false}
                renderItem={({item}) => {
                  return <RecentViewedHotels hotel={item} />;
                }}
                ListEmptyComponent={
                  <View
                    style={{
                      width: screenWidth / 1.1,
                    }}>
                    <View style={[layoutStyles.noContWrap, {paddingTop: 40}]}>
                      <Text style={layoutStyles.commentTxt}>
                        {t('common:noRecentHotels')}
                      </Text>
                    </View>
                  </View>
                }
              />
            </View>
          </View>
          {/* Feed Popular Movie */}
          <View style={mainStyles.mainContWrap}>
            <View style={mainStyles.titBox}>
              <Text style={mainStyles.tit}>
                {t('common:feedPopularVideos')}
              </Text>
              <TouchableOpacity
                style={layoutStyles.flexRowCenter}
                onPress={() =>
                  navigation.navigate('FeedMain', {screen: 'Main'})
                }>
                <Text style={mainStyles.btnMoreTxt}>{t('common:seeMore')}</Text>
                <FastImage
                  source={require('../../assets/img/icon_arrow_right_white.png')}
                  style={mainStyles.iconArrow}
                />
              </TouchableOpacity>
            </View>
            <>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={{flexDirection: 'row'}}>
                {feedListLoading ? (
                  <PopularFeedsLoader />
                ) : feedList?.length > 0 ? (
                  feedList?.map(item => {
                    return (
                      <View style={{width: 170}}>
                        <FeedList
                          height={240}
                          feedType={{width: 160}}
                          item={item}
                          route={'Main'}
                          view_by={'best'}
                        />
                      </View>
                    );
                  })
                ) : (
                  <View style={{width: screenWidth / 1.1}}>
                    <EmptyComponent>{t('common:noFeed')}</EmptyComponent>
                  </View>
                )}
              </ScrollView>
            </>
          </View>

          {/* Best Hotel */}

          <View style={[mainStyles.bestHotelContWrap]}>
            <View style={mainStyles.bestHotelWrap}>
              <View style={mainStyles.titCenterBox}>
                <FastImage
                  source={require('../../assets/img/icon_best_hotel.png')}
                  style={mainStyles.iconBest}
                />
                <Text style={mainStyles.tit}>
                  {t('common:bestRatedHotel')}
                  {selectedLanguageCode === 'en' ? null : (
                    <Text style={mainStyles.titBest}> BEST</Text>
                  )}
                </Text>
                <Text style={mainStyles.desc}>
                  {t('common:hotelWithHishestSatisfication')}
                </Text>
              </View>
            </View>
          </View>
          {bestRatedHotelsLoading ? <BestHotelLoader /> : <BestRatedHotels />}

          {/* Recommended travel */}
          {/* New design */}

          <View style={[mainStyles.bestHotelContWrap]}>
            <View>
              <View style={mainStyles.titCenterBox}>
                <FastImage
                  source={require('../../assets/img/icon_best_star_hotel.png')}
                  style={mainStyles.iconBest}
                />

                <Text style={mainStyles.tit}>
                  {t('common:mdRecommendHotel')}
                  {selectedLanguageCode === 'en' ? null : (
                    <Text style={mainStyles.titBest}> BEST</Text>
                  )}
                </Text>

                <Text style={mainStyles.desc}>
                  {t('common:hotelWithHishestSatisfication')}
                </Text>
              </View>
            </View>
          </View>
          {recommedHotelsLoading ? (
            <View style={{flexDirection: 'row'}}>
              <BestHotelLoader />
            </View>
          ) : (
            <RecommandedHotels />
          )}

          {/* Events */}
          <OnGoingEvents />
          {/* footer */}
          <FooterPage style={mainStyles.mainContWrap} />

          {/* Recent Reservation List */}
          <View style={mainStyles.recentRsvWrap}>
            <TouchableOpacity
              style={[mainStyles.titleWrap, layoutStyles.centerPadding]}
              onPress={() => {
                setIsVisible(!isVisible);
              }}>
              <Text style={mainStyles.title}>
                {t('common:recentlyBookingHistory')}
              </Text>
              <View
                style={[mainStyles.btnToggle, isVisible && mainStyles.isActive]}
              />
            </TouchableOpacity>
            {isVisible && (
              <View style={mainStyles.recentRsvCont}>
                <FlatList
                  data={bookingLists?.dataList}
                  pagingEnabled
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  renderItem={({item}) => <RecentReserve item={item} />}
                />
              </View>
            )}
          </View>
        </ScrollView>
        <TouchableOpacity style={mainStyles.btnChat}>
          <FastImage
            source={require('../../assets/img/icon_chat.png')}
            style={mainStyles.iconChatbot}
          />
        </TouchableOpacity>
        <ButtonTop onPress={scrollTop} />
        <ModalComponent
          modalVisible={notificationVisible}
          setModalVisible={setNotificationVisible}>
          <Text style={textStyles.modalText}>
            {t('common:notificationHistoryRequires')} {'\n'}
            {t('common:wouldYouWantLogin')}
          </Text>
          <View style={[buttonStyles.roomButton, buttonStyles.wrapSpace]}>
            <ButtonComponent
              title={t('common:close')}
              style={[
                buttonStyles.bgWhite,
                buttonStyles.btnSm,
                buttonStyles.many,
              ]}
              textType={[buttonStyles.fontBlack, buttonStyles.font15]}
              onPress={() => setNotificationVisible(false)}
            />
            <ButtonComponent
              title={t('common:doLogin')}
              style={[
                buttonStyles.bgBlue,
                buttonStyles.btnSm,
                buttonStyles.many,
              ]}
              textType={[buttonStyles.fontWhite, buttonStyles.font15]}
              onPress={() => {
                navigation.navigate('Login', {nav: 'Push'}),
                  setNotificationVisible(false);
              }}
            />
          </View>
        </ModalComponent>
        <Modal
          animationType="slide"
          transparent={true}
          visible={locationVisible}
          onRequestClose={() => {
            setLocationVisible(!locationVisible);
          }}>
          <View
            style={{
              width: '100%',
              height: height,
              justifyContent: 'flex-end',
            }}>
            <View
              style={{
                width: '100%',
                height: Platform.OS === 'android' ? height : height - 50,

                borderTopStartRadius: 20,
                borderTopEndRadius: 20,
              }}>
              <Location
                setLocationVisible={setLocationVisible}
                title={t('common:enterDestination')}
                onMain={true}
                location={{
                  currentLatitude: currentLatitude,
                  currentLongitude: currentLongitude,
                }}
                handleSearch={handleSearch}
              />
            </View>
          </View>
        </Modal>
      </View>
    </SafeAreaView>
  );
};

export default MainPage;
