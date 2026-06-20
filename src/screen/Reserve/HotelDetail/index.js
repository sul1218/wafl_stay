/* eslint-disable react-hooks/exhaustive-deps */
import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  SafeAreaView,
  TouchableOpacity,
  FlatList,
  Modal,
  Dimensions,
  ActivityIndicator,
  Alert,
  Platform,
  StatusBar,
  StyleSheet,
  Animated,
} from 'react-native';
import moment from 'moment';
import layoutStyles from '../../../assets/styles/layout';
import textStyles from '../../../assets/styles/text';
import buttonStyles from '../../../assets/styles/button';
import reserveStyles from '../../../assets/styles/reserve';
import modalStyles from '../../../assets/styles/modal';
import AntDesign from 'react-native-vector-icons/AntDesign';
import ButtonComponent from '../../../components/Inc/ButtonComponent'; //Button component
import Text from '../../../components/Inc/TextComponent'; //font
import ButtonTop from '../../../components/Inc/ButtonTop';
import IntroCompoent from '../_Intro';
import {FacilitiesInfo} from '../_FacilitiesInfo';
import PolicyCompoent from '../_Policy';
import FaqCompoent from '../_Faq';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import {hotelDetailCreators} from './redux/hotelDetail.action';
import RenderHotelImages from './components/renderhotelImages';
import HotelDetailLoader from '../../../components/skeltonLoaders/hotelDetailLoader';
import FastImage from 'react-native-fast-image';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import MapView, {PROVIDER_GOOGLE, Marker} from 'react-native-maps';
import StarRating from './components/HotelStarRating';
import Calendar from '../../Search/Date';
import Room from '../../Search/Room';
import Feather from 'react-native-vector-icons/Feather';
import ModalComponent from '../../../components/Inc/Modal'; //Modal
import {Var} from '../../../assets/styles/var';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import RenderRoomsNewDesign from './components/renderRoomsNewDesign';
import FeedList from '../../Feed/_feedList';
import {NumbersWithCommas, createGrouping} from '../../../utils/functions';
import {getUniqueId} from '../../Search/utils';
import {hotelSearchCreators} from '../../Search/redux/hotelSearch.action';
import HotelRoomsLoader from '../../../components/skeltonLoaders/hotelRoomsLoader';
import Share from '../../Feed/_Share';
import HotelMap from './components/hotelMap';
import HeaderComponentUpdated from '../../../components/Inc/HeaderComponentUpdated';
import Clipboard from '@react-native-community/clipboard';
import Toast from 'react-native-simple-toast';
import {Icons} from '../../../config/constants/utilities';
import AllAmenities from './components/allAmenities';
import HygieneAndSafety from './components/hygieneAndSafety';

const HotelListPage = ({navigation, route}) => {
  // Variables
  const roomsPayload = route?.params;
  const screen = route?.params?.screen;
  const scrollY = new Animated.Value(0);
  const HEIGHT = Platform.OS === 'android' ? 60 : 110;

  const dispatch = useDispatch();
  const {t, i18n} = useTranslation();
  const selectedLanguageCode = i18n.language;
  const height = Dimensions.get('window').height;
  const screenWidth = Dimensions.get('window').width;
  const {hotelDetail, hotelFeeds, hotelRooms} = useSelector(
    state => state?.hotelDetail,
  );
  const {hotelSearchParams, checkInDat, checkOutDat, rooms} = useSelector(
    state => state?.hotelsList,
  );
  const amenitiesData = createGrouping(hotelDetail?.popularAmenities, Icons(t));

  const {hotelDetailLoading, hotelRoomsLoading} = useSelector(
    state => state?.loadingStates,
  );
  // Hooks
  const [modalVisible, setModalVisible] = useState(false);
  const [loginModalVisible, setLoginModalVisible] = useState(false);
  const [calenderVisible, setCalenderVisible] = useState(false);
  const [amenitiesVisible, setAmenitiesVisible] = useState(false);
  const [hygieneVisible, setHygieneVisible] = useState(false);
  const [modalVisibleShare, setmodalVisibleShare] = useState(false);
  const [componentVisible, setComponentVisible] = useState(false);
  const [mapModal, setMapModal] = useState(false);
  const [hotelFacilities, setHotelFacilities] = useState(false);
  const [roomFacilities, setRoomFacilities] = useState(false);
  const [policy, setPolicy] = useState(false);
  const [information, setInformation] = useState(false);
  const five_days_later = moment().add(5, 'd').format('YYYY-MM-DD');
  const six_days_later = moment().add(6, 'd').format('YYYY-MM-DD');

  const [showFullContent, setShowFullContent] = useState(4);

  const {loginUser} = useSelector(state => state.user);
  const onLiked = id => {
    dispatch(
      hotelDetailCreators.favouriteHotel({
        hotel_id: id,
        lang: selectedLanguageCode,
      }),
    );
  };
  const renderImages = ({item, index}) => {
    return (
      <RenderHotelImages
        item={item}
        index={index}
        screen={screen}
        imageLength={hotelDetail?.hotel_images?.length}
        title={'Hotel Images'}
        galleryImages={hotelDetail?.hotel_images}
      />
    );
  };
  const {latitude, longitude, point_type, ...roomsConditions} =
    hotelSearchParams;

  const loadData = async () => {
    try {
      const uniqueId = await getUniqueId();

      const hotelDetailAction = hotelDetailCreators.hotelDetail({
        hotel_id: roomsPayload?.hotel_id,
        device_id: uniqueId,
        lang: selectedLanguageCode,
      });

      const hotelFeedsAction = hotelDetailCreators.hotelFeeds({
        id: roomsPayload?.hotel_id,
        lang: selectedLanguageCode,
      });

      const checkInAction =
        !checkInDat &&
        hotelSearchCreators.checkInDate(
          new Date(`${five_days_later}`).toISOString().split('T')[0],
        );

      const checkOutAction =
        !checkOutDat &&
        hotelSearchCreators.checkOutDate(
          new Date(`${six_days_later}`).toISOString().split('T')[0],
        );

      await Promise.all([
        dispatch(hotelDetailAction),
        dispatch(hotelFeedsAction),
        checkInAction && dispatch(checkInAction),
        checkOutAction && dispatch(checkOutAction),
      ]);
    } catch (error) {
      console.log('Error:', error);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    dispatch(
      hotelDetailCreators.hotelRooms({
        hotel_Id: roomsPayload?.hotel_id,
        lang: selectedLanguageCode,
        api_body: {
          check_in: checkInDat
            ? checkInDat
            : new Date(`${five_days_later}`).toISOString().split('T')[0],
          check_out: checkOutDat
            ? checkOutDat
            : new Date(`${six_days_later}`).toISOString().split('T')[0],
          occupancy: rooms,
        },
      }),
    );
  }, [checkInDat, rooms]);

  const scrollRef = useRef(); // Create scrollRef constant
  const scrollTop = () => {
    scrollRef.current.scrollTo({
      x: 0, // Required
      y: 0, // Required
      animated: true,
    });
  };
  const handleButtonClick = () => {
    const scrollHeight = 1350; // Adjust this value according to your needs
    scrollRef.current.scrollTo({y: scrollHeight, animated: true});
  };

  if (Platform.OS === 'android') {
    StatusBar.setBackgroundColor('#000');
    // StatusBar.setTranslucent(false);
    StatusBar.setBarStyle('light-content');
  }

  const copyToClipboard = item => {
    Clipboard.setString(item);
    Toast.show(t('common:copiedAddress'), Toast.BOTTOM, {
      /** 'Copied to Clipboard!' ->  t('common:copiedUrl') */
      backgroundColor: '#eee',
      textColor: '#000',
    });
  };

  const renderAmenties = ({item}) => {
    return (
      <View
        style={[
          {alignItems: 'center', marginTop: 10, width: screenWidth / 5.5},
        ]}>
        {item?.icon}
        <Text style={reserveStyles.amentiesTitle}>{item?.title_en}</Text>
      </View>
    );
  };

  return (
    <View style={{height: height}}>
      <SafeAreaView
        style={[layoutStyles.container, layoutStyles.containerBlack]}>
        <StatusBar
          translucent={false}
          backgroundColor="#007AFF"
          barStyle={'light-content'}
        />
        <View style={layoutStyles.container}>
          <Animated.View
            style={[
              layoutStyles.searchBarWrapper,
              {
                transform: componentVisible
                  ? ''
                  : [
                      {
                        translateY: Animated.diffClamp(
                          scrollY,
                          -10,
                          HEIGHT,
                        ).interpolate({
                          inputRange: [0, HEIGHT],
                          outputRange: [0, -HEIGHT],
                          extrapolate: 'clamp',
                        }),
                      },
                    ],
              },
            ]}>
            <HeaderComponentUpdated
              title={
                hotelDetailLoading ? (
                  <ActivityIndicator color={'#fff'} size={40} />
                ) : (
                  hotelDetail?.hotel_name
                )
              }
              headerStyle={reserveStyles.headerHotelName}
              route={roomsPayload?.screen ? roomsPayload?.screen : ''}>
              <View style={[buttonStyles.btnRefreshWrap]}>
                <TouchableOpacity
                  onPress={() =>
                    loginUser?.accessToken
                      ? onLiked(hotelDetail?.hotel_id)
                      : setLoginModalVisible(true)
                  }
                  style={{marginRight: 10}}>
                  {hotelDetail?.this_favor ? (
                    <FontAwesome name="heart" size={25} color="#2c40ff" />
                  ) : (
                    <FontAwesome name="heart-o" size={25} color="#fff" />
                  )}
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setmodalVisibleShare(true)}>
                  <FastImage
                    source={require('../../../assets/img/icon_share_white.png')}
                    style={reserveStyles.iconBtnShare}
                  />
                </TouchableOpacity>
              </View>
            </HeaderComponentUpdated>
          </Animated.View>
          {hotelDetailLoading ? (
            <HotelDetailLoader />
          ) : (
            <Animated.ScrollView
              ref={scrollRef}
              showsVerticalScrollIndicator={false}
              onScroll={Animated.event(
                [{nativeEvent: {contentOffset: {y: scrollY}}}],
                {
                  useNativeDriver: true,
                  listener: event => {
                    const {contentOffset} = event.nativeEvent;
                    const newScrollAmount = contentOffset.y; // Assuming vertical scroll

                    newScrollAmount < 0 && Platform.OS === 'ios'
                      ? setComponentVisible(true)
                      : setComponentVisible(false);
                  },
                },
              )}>
              <View style={layoutStyles.pageBottom24}>
                {/* detail top */}
                <TouchableOpacity
                  onPress={() => {
                    hotelDetail.hotel_review_cnt === 0
                      ? Alert.alert(t('common:Noreviews'))
                      : screen === 'Feed'
                      ? navigation.navigate('HotelReviewFeed', {
                          hotelId: roomsPayload?.hotel_id,
                          hotelName: hotelDetail?.hotel_name,
                          hotelReviewsCount: hotelDetail?.hotel_review_cnt,
                        })
                      : screen === 'MyActivity'
                      ? navigation.navigate('HotelReviewActivity', {
                          hotelId: roomsPayload?.hotel_id,
                          hotelName: hotelDetail?.hotel_name,
                          hotelReviewsCount: hotelDetail?.hotel_review_cnt,
                        })
                      : screen === 'Reserve'
                      ? navigation.navigate('HotelReviewReserve', {
                          hotelId: roomsPayload?.hotel_id,
                          hotelName: hotelDetail?.hotel_name,
                          hotelReviewsCount: hotelDetail?.hotel_review_cnt,
                        })
                      : navigation.navigate('HotelReview', {
                          hotelId: roomsPayload?.hotel_id,
                          hotelName: hotelDetail?.hotel_name,
                          hotelReviewsCount: hotelDetail?.hotel_review_cnt,
                        });
                  }}
                  style={[
                    layoutStyles.centerPadding,
                    reserveStyles.detailTop,
                    {marginTop: 54},
                  ]}>
                  <View style={[reserveStyles.topWrap]}>
                    <Text style={reserveStyles.checkTxt}>
                      {t('common:expediaRating')}(
                    </Text>
                    <View style={reserveStyles.detailTopInfo}>
                      <Text
                        style={[reserveStyles.checkTxt, reserveStyles.blue]}>
                        {hotelDetail?.hotel_asse}
                      </Text>
                      <Text style={[reserveStyles.checkTxt]}>/ 5.0 –</Text>
                      <Text
                        style={[
                          reserveStyles.checkTxt,
                          reserveStyles.checkTxtBold,
                        ]}>
                        {hotelDetail?.hotel_asse_text}
                      </Text>
                    </View>
                    <Text style={reserveStyles.checkTxt}>)</Text>
                  </View>
                  <View style={reserveStyles.gradeWrap}>
                    <View style={{width: '25%'}}></View>
                    <View
                      style={{
                        width: '45%',
                        alignItems: 'flex-end',
                      }}>
                      <StarRating
                        type={'detail'}
                        color={'#2c40ff'}
                        rating={Number(hotelDetail?.hotel_star)}
                        maxRating={Number(5)}
                        style={{borderBottomWidth: 0.8}}
                      />
                    </View>
                    <View style={{width: '30%', alignItems: 'center'}}>
                      <Text
                        style={[
                          reserveStyles.checkTxt,
                          reserveStyles.checkTxtBold,
                        ]}>
                        {hotelDetail?.hotel_review_cnt} {t('common:Review')}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
                {/* Hotel Gallery */}
                <View>
                  <FlatList
                    horizontal
                    data={hotelDetail?.hotel_images}
                    renderItem={renderImages}
                    showsHorizontalScrollIndicator={false}
                    pagingEnabled
                  />
                </View>
                {/* Hotel info */}
                <View style={[layoutStyles.centerPadding]}>
                  <View style={[reserveStyles.infoItem]}>
                    <View style={reserveStyles.infoTxt}>
                      <View style={reserveStyles.review}>
                        <Text
                          style={[
                            reserveStyles.reviewText,
                            reserveStyles.reviewTextBold,
                          ]}>
                          {hotelDetail?.hotel_asse}
                        </Text>
                        <Text
                          style={[
                            reserveStyles.reviewText,
                            reserveStyles.reviewTotal,
                          ]}>
                          /5.0 -
                        </Text>
                        <Text
                          style={[
                            reserveStyles.reviewText,
                            reserveStyles.reviewTextBold,
                          ]}>
                          {hotelDetail?.hotel_asse_text}
                        </Text>
                      </View>
                      <View style={reserveStyles.hotelTitBox}>
                        <Text style={reserveStyles.tit}>
                          {hotelDetail?.hotel_name}
                        </Text>
                      </View>
                      {hotelDetail?.hotel_addr && (
                        <Text style={reserveStyles.address}>
                          {hotelDetail?.hotel_addr}
                        </Text>
                      )}
                      <TouchableOpacity>
                        <Text
                          style={[
                            reserveStyles.topRateTxt,
                          ]}>{`영상(2) >`}</Text>
                      </TouchableOpacity>
                    </View>
                    {hotelRooms?.[0]?.rates?.[0]?.day_amt ? (
                      <View style={[reserveStyles.infoPrice]}>
                        <Text style={reserveStyles.price}>
                          {NumbersWithCommas(
                            hotelRooms?.[0]?.rates?.[0]?.day_amt,
                          )}
                          <Text style={reserveStyles.priceTotal}>
                            {t('common:kRWPrice')}
                          </Text>
                        </Text>
                        <Text style={reserveStyles.priceStandard}>
                          {t('common:perRoomNight')}
                        </Text>
                        <Text style={reserveStyles.priceStandard}>
                          {t('common:includingTax')}
                        </Text>
                      </View>
                    ) : null}
                  </View>
                  <View style={reserveStyles.bottomBorder} />
                </View>
                {/* feed */}
                <View
                  style={[layoutStyles.centerPadding, reserveStyles.feedWrap]}>
                  <View style={reserveStyles.titBox}>
                    <Text style={[reserveStyles.feedTit, reserveStyles.blue]}>
                      {hotelDetail?.hotel_name}
                    </Text>
                    <Text style={reserveStyles.feedTit}>
                      {t('common:checkMembersFeed')}
                    </Text>
                  </View>

                  <FlatList
                    data={hotelFeeds}
                    horizontal
                    renderItem={({item}) => (
                      <FeedList
                        height={200}
                        line={2}
                        item={item}
                        view_by={'hotel'}
                        feedType={reserveStyles.hotelFeeds}
                        route={screen}
                      />
                    )}
                    showsHorizontalScrollIndicator={false}
                  />
                </View>
                <View style={[layoutStyles.centerPadding]}>
                  <>
                    <View style={{marginTop: 30}}>
                      <Text
                        style={{
                          fontSize: 16,
                          fontFamily: Var.defaultFontBold,
                          lineHeight: 18,
                          color: '#000',
                          marginBottom: 5,
                        }}>
                        {t('common:popularAmenities')}
                      </Text>

                      <FlatList
                        data={amenitiesData}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        renderItem={renderAmenties}
                      />

                      <TouchableOpacity
                        onPress={() => setAmenitiesVisible(true)}
                        style={{
                          alignSelf: 'flex-end',
                          flexDirection: 'row',
                          alignItems: 'center',
                        }}>
                        <Text style={{color: Var.blue}}>
                          {t('common:allAmenities')}
                        </Text>
                        <AntDesign name={'right'} size={15} color={Var.blue} />
                      </TouchableOpacity>
                    </View>
                    <View style={{marginTop: 10}} />
                    <Text
                      style={{
                        fontSize: 16,
                        fontFamily: Var.defaultFontBold,
                        lineHeight: 18,
                        color: 'gray',
                      }}>
                      {t('common:hygieneSafetyMeasures')}
                    </Text>

                    <FlatList
                      data={hotelDetail?.hygiene_safety}
                      renderItem={({item, index}) => {
                        return (
                          <View
                            style={{
                              width: '100%',
                              flexDirection: 'row',
                              top: 10,
                            }}>
                            {index <= showFullContent ? (
                              <>
                                <View style={{width: '7%'}}>
                                  <Feather
                                    name="check"
                                    size={20}
                                    color={'gray'}
                                  />
                                </View>
                                <Text
                                  style={{
                                    fontSize: 14.5,
                                    fontFamily: Var.defaultFont,
                                    lineHeight: 18,
                                    marginBottom: 8,
                                    color: 'gray',
                                  }}>
                                  {item?.name}
                                </Text>
                              </>
                            ) : null}
                          </View>
                        );
                      }}
                    />
                    <TouchableOpacity
                      onPress={() => setHygieneVisible(true)}
                      style={{
                        width: '100%',
                        alignItems: 'flex-end',
                        justifyContent: 'flex-end',
                        top: 5,
                        flexDirection: 'row',
                      }}>
                      <Text
                        style={{
                          fontSize: 17,
                          fontFamily: Var.defaultFont,
                          color: Var.blue,
                        }}>
                        See all
                      </Text>
                      <AntDesign
                        name={'right'}
                        size={15}
                        color={Var.blue}
                        style={{bottom: 1}}
                      />
                    </TouchableOpacity>
                  </>
                  <View
                    style={{
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginTop: 25,
                    }}>
                    <Text>{hotelDetail?.descriptions?.business_amenities}</Text>
                  </View>
                  {/* location */}
                  <View style={reserveStyles.secWrap}>
                    <Text style={reserveStyles.contDetailTit}>
                      {t('common:location')}
                    </Text>
                    <TouchableOpacity
                      style={{borderRadius: 12, aspectRatio: 1 / 0.6}}
                      onPress={() => setMapModal(true)}>
                      {hotelDetail?.hotel_latitude ? (
                        <MapView
                          provider={PROVIDER_GOOGLE}
                          scrollEnabled={false}
                          style={reserveStyles.height300}
                          region={{
                            latitude: Number(hotelDetail?.hotel_latitude),
                            longitude: Number(hotelDetail?.hotel_longitude),
                            latitudeDelta: 0.009,
                            longitudeDelta: 0.009,
                          }}>
                          <Marker
                            draggable
                            coordinate={{
                              latitude: Number(hotelDetail?.hotel_latitude),
                              longitude: Number(hotelDetail?.hotel_longitude),
                            }}
                            onDragEnd={e =>
                              alert(JSON.stringify(e.nativeEvent.coordinate))
                            }
                            title={hotelDetail?.hotel_name}
                          />
                        </MapView>
                      ) : null}
                    </TouchableOpacity>
                    <View style={[{marginTop: 10, flexDirection: 'row'}]}>
                      <View style={{width: '5%'}}>
                        <FastImage
                          source={require('../../../assets/img/icon_map.png')}
                          style={reserveStyles.iconMap}
                        />
                      </View>
                      <Text style={[reserveStyles.mapTxt, {width: '80%'}]}>
                        {hotelDetail?.hotel_addr}
                      </Text>

                      <TouchableOpacity
                        onPress={() => copyToClipboard(hotelDetail?.hotel_addr)}
                        style={[reserveStyles.btnDetail, {width: '30%'}]}>
                        <Text
                          style={
                            (reserveStyles.btnDetailTxt, {textAlign: 'center'})
                          }>
                          {t('common:copyAddress')}
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>

                  {/* Room list */}
                  <View style={reserveStyles.secWrap}>
                    <Text style={reserveStyles.contDetailTit}>
                      {t('common:selectRoom')}
                    </Text>
                    <View>
                      <TouchableOpacity
                        style={layoutStyles.headerComp}
                        onPress={() => setCalenderVisible(true)}>
                        <Ionicons
                          name="calendar-sharp"
                          size={22}
                          color="#000"
                        />
                        <View style={{marginLeft: 10}}>
                          <Text style={textStyles.searchPropsText}>
                            {t('common:checkIn')} ~ {t('common:checkOut')}
                          </Text>
                          <Text>
                            {checkInDat} ~ {checkOutDat}
                          </Text>
                        </View>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={layoutStyles.headerComp}
                        onPress={() => setModalVisible(!modalVisible)}>
                        <FontAwesome5 name="user-alt" size={22} color="#000" />
                        <View style={{marginLeft: 10}}>
                          <Text style={textStyles.searchPropsText}>
                            {t('common:rooms')}
                          </Text>
                          <Text>
                            {t('common:guestRoom')} {rooms?.length}
                            {t('common:numOfPeople')}{' '}
                            {rooms?.reduce((accumulator, obj) => {
                              Object.values(obj).forEach(value => {
                                if (typeof value === 'number') {
                                  accumulator += value;
                                }
                              });
                              return accumulator;
                            }, 0)}
                            {t('common:people')}
                          </Text>
                        </View>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
                <>
                  <FlatList
                    data={hotelRooms}
                    showsVerticalScrollIndicator={false}
                    renderItem={({item}) => {
                      return (
                        <RenderRoomsNewDesign
                          items={item}
                          roomsPayload={roomsPayload}
                          screen={screen}
                        />
                      );
                    }}
                    ListEmptyComponent={
                      hotelRoomsLoading ? (
                        <HotelRoomsLoader />
                      ) : (
                        <View
                          style={{
                            paddingBottom: 30,
                            paddingTop: 10,
                            alignItems: 'center',
                          }}>
                          <Text style={{fontSize: 16}}>
                            {t('common:noAvailableRooms')}
                          </Text>
                        </View>
                      )
                    }
                  />
                </>

                <View style={styles.subTabsCon}>
                  <TouchableOpacity
                    style={styles.subTab}
                    onPress={() => setHotelFacilities(true)}>
                    <Text style={{textAlign: 'center'}}>
                      {t('common:hotelFacilities')}
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.subTab}
                    onPress={() => setRoomFacilities(true)}>
                    <Text style={{textAlign: 'center'}}>
                      {t('common:roomFacilities')}
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.subTab}
                    onPress={() => setPolicy(true)}>
                    <Text style={{textAlign: 'center'}}>
                      {t('common:policy')}
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.subTab, {borderRightWidth: 0}]}
                    onPress={() => setInformation(true)}>
                    <Text style={{textAlign: 'center'}}>
                      {t('common:information')}
                    </Text>
                  </TouchableOpacity>
                </View>

                <ButtonComponent
                  style={[buttonStyles.bgBlue, buttonStyles.btnBdrNone]}
                  afterIcon={require('../../../assets/img/icon_arrow_right_white.png')}
                  afterIconType={buttonStyles.iconArrow}
                  onPress={() => handleButtonClick()}>
                  <Text style={[buttonStyles.fontWhite]}>
                    {t('common:editScheduleRoom')}
                  </Text>
                </ButtonComponent>
              </View>
            </Animated.ScrollView>
          )}
          <ButtonTop onPress={scrollTop} />
          <Modal
            animationType="slide"
            transparent={true}
            visible={
              modalVisible ||
              calenderVisible ||
              mapModal ||
              amenitiesVisible ||
              hygieneVisible ||
              hotelFacilities ||
              roomFacilities ||
              policy ||
              information
            }
            onRequestClose={() => {
              setHotelFacilities(false);
              setRoomFacilities(false);
              setPolicy(false);
              setInformation(false);
              setHygieneVisible(false);
              setAmenitiesVisible(false);
              setModalVisible(false);
              setCalenderVisible(false);
              setMapModal(false);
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
                  height: Platform.OS === 'ios' ? height - 60 : height,
                  borderTopStartRadius: 20,
                  borderTopEndRadius: 20,
                }}>
                {calenderVisible ? (
                  <Calendar
                    title={t('common:checkInOut')}
                    setCalenderVisible={setCalenderVisible}
                  />
                ) : null}
                {modalVisible ? (
                  <Room
                    modalVisible={modalVisible}
                    setModalVisible={setModalVisible}
                    title={t('common:roomPeople')}
                  />
                ) : null}
                {mapModal ? (
                  <HotelMap title={t('common:map')} setMapModal={setMapModal} />
                ) : null}
                {amenitiesVisible ? (
                  <AllAmenities
                    modalVisible={amenitiesVisible}
                    setModalVisible={setAmenitiesVisible}
                    data={amenitiesData}
                  />
                ) : null}
                {hygieneVisible ? (
                  <HygieneAndSafety
                    setModalVisible={setHygieneVisible}
                    data={hotelDetail?.hygiene_safety}
                  />
                ) : null}
                {hotelFacilities ? (
                  <IntroCompoent
                    info={hotelDetail}
                    setModalVisible={setHotelFacilities}
                  />
                ) : null}
                {roomFacilities ? (
                  <FacilitiesInfo
                    facility={hotelDetail}
                    setModalVisible={setRoomFacilities}
                  />
                ) : null}
                {policy ? <PolicyCompoent setModalVisible={setPolicy} /> : null}
                {information ? (
                  <FaqCompoent
                    info={hotelDetail}
                    setModalVisible={setInformation}
                  />
                ) : null}
              </View>
            </View>
          </Modal>
          {/* share */}
          <ModalComponent
            modalVisible={modalVisibleShare}
            onClose={() => setmodalVisibleShare(false)}
            setModalVisible={setmodalVisibleShare}
            modalAlign={modalStyles.bottom}
            modalType={modalStyles.bottomView}>
            <Share
              setmodalVisibleShare={setmodalVisibleShare}
              hotelDetail={hotelDetail}
            />
          </ModalComponent>
          <ModalComponent
            modalVisible={loginModalVisible}
            setModalVisible={setLoginModalVisible}>
            <Text style={textStyles.modalText}>
              {t('common:thisActionRequiredLogin')}
              {'\n'}
              {t('common:wouldYouWantToLogin')}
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
                onPress={() => {
                  setLoginModalVisible(false);
                }}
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
                  navigation.navigate('Login', {nav: 'HDetail'}),
                    setLoginModalVisible(false);
                }}
              />
            </View>
          </ModalComponent>
        </View>
      </SafeAreaView>
    </View>
  );
};
export default HotelListPage;

const styles = StyleSheet.create({
  headerWrap: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 54,
    backgroundColor: '#383737',
    borderBottomLeftRadius: 22,
    borderBottomRightRadius: 22,
    zIndex: 10,
  },
  title: {
    color: '#fff',
    fontSize: 18,
    lineHeight: 20,
    letterSpacing: 0,
    fontFamily: Var.defaultFontBold,
    marginHorizontal: 40,
    textAlign: 'center',
  },
  btnBack: {
    position: 'absolute',
    top: '50%',
    marginTop: -9.5,
    left: Var.pdH,
  },
  btnBackIcon: {
    resizeMode: 'contain',
    width: 22,
    height: 18,
  },
  subTabsCon: {
    width: '92%',
    borderWidth: 1,
    borderColor: '#D3D3D3',
    flexDirection: 'row',
    alignSelf: 'center',
    marginBottom: 30,
  },
  subTab: {
    width: '25%',
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: '#D3D3D3',
    borderRightWidth: 1,
    paddingVertical: 6,
  },
});
