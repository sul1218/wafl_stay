import React, {useState, useRef, useEffect} from 'react';
import {
  TextInput,
  View,
  SafeAreaView,
  TouchableOpacity,
  FlatList,
  Dimensions,
  RefreshControl,
  BackHandler,
  Keyboard,
  StatusBar,
  Platform,
} from 'react-native';
import {useTranslation} from 'react-i18next';
import _ from 'lodash';
import layoutStyles from '../../assets/styles/layout';
import buttonStyles from '../../assets/styles/button';
import textStyles from '../../assets/styles/text';
import feedListStyles from '../../assets/styles/feedList'; //list styles
import Header from '../../components/Inc/HeaderComponent'; //hearder
import Text from '../../components/Inc/TextComponent'; //font
import ButtonTop from '../../components/Inc/ButtonTop';
import FeedItem from './_feedList'; //feed list
import ButtonComponent from '../../components/Inc/ButtonComponent';
import {useDispatch, useSelector} from 'react-redux';
import {feedCreators} from './redux/feed.action';
import {FeedSearchLoader} from '../../components/skeltonLoaders/feedLoader/feedSearchLoader';
import {FeedListLoader} from '../../components/skeltonLoaders/feedLoader/feedListLoader';
import ModalComponent from '../../components/Inc/Modal';
import FastImage from 'react-native-fast-image';
import EmptyComponent from '../../components/Inc/EmptyComponent';

const FeedList = ({navigation, route}) => {
  const [searchText, setSearchText] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);
  const [page, setPage] = useState(1);
  const inputRef = useRef(null);
  const dispatch = useDispatch();
  const {t, i18n} = useTranslation();
  const selectedLanguageCode = i18n.language;
  const c_route = route?.params?.title
    ? route?.params?.title
    : route?.params?.screen;

  const data = [
    {label: `${t('common:byPopularity')}`, value: '0'},
    {label: `${t('common:mostRecentlyAdded')}`, value: '1'},
    {label: `${t('common:byHotelPrice')}`, value: '2'},
  ];
  const {feedList, feedListResponse, feedView, feedListSearch} = useSelector(
    state => state.feedStates,
  );
  const {feedListSearchLoading, feedListLoading} = useSelector(
    state => state?.loadingStates,
  );
  const screenWidth = Dimensions.get('window').width;
  const scrollRef = useRef(); // Create scrollRef constant
  const scrollTop = () => {
    scrollRef.current
      ? scrollRef.current.scrollToOffset({offset: 0, animated: true})
      : null;
  };

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setKeyboardVisible(true); // or some other action
      },
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setKeyboardVisible(false); // or some other action
      },
    );

    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => true,
    );
    return () => backHandler.remove();
  }, []);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      fetchFeed();
    });
    return unsubscribe;
  }, [navigation]);

  const fetchFeed = () => {
    dispatch(
      feedCreators.feedListAction({
        data: {
          per_page: encodeURIComponent(JSON.stringify(10)),
          curr_pgae: encodeURIComponent(JSON.stringify(1)),
          lang: selectedLanguageCode,
        },
      }),
    );
  };

  function searchFeed(text) {
    setSearchText(text);
    text === '' ? fetchFeed() : fetchAutoSearch(text);
  }
  const {loginUser} = useSelector(state => state.user);

  const fetchAutoSearch = text => {
    dispatch(
      feedCreators.feedListSearchAction({
        data: {
          search_word: text,
          per_page: 10,
          curr_pgae: 1,
          sort_by: 'best',
          lang: selectedLanguageCode,
        },
      }),
    );
  };

  const onRefresh = () => {
    dispatch(
      feedCreators.feedListAction({
        data: {
          per_page: encodeURIComponent(JSON.stringify(10)),
          curr_pgae: encodeURIComponent(JSON.stringify(1)),
          lang: selectedLanguageCode,
        },
      }),
    );
  };

  const handleButtonClick = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const onEndReached = () => {
    searchText === ''
      ? (dispatch(
          feedCreators.feedListAction({
            data: {
              per_page: encodeURIComponent(JSON.stringify(10)),
              curr_pgae: encodeURIComponent(JSON.stringify(page + 1)),
              lang: selectedLanguageCode,
              concat: true,
            },
          }),
        ),
        setPage(page + 1))
      : null;
  };

  const renderHeader = () => {
    return (
      <>
        <Text style={feedListStyles.TopNotice}>
          {t('common:smartTravelWithMovie')}
          {/* {'\n'}
          {t('common:mileageAccumulates')} */}
        </Text>
        {/*search*/}
        <TouchableOpacity
          style={feedListStyles.searchArea}
          onPress={() => handleButtonClick()}>
          <TextInput
            ref={inputRef}
            value={searchText}
            onChangeText={text => searchFeed(text)}
            // onChangeText={text => setSearchText(text)}
            placeholder={t('common:EntersearchFeed')}
            placeholderTextColor={'#999'}
            onFocus={() => setKeyboardVisible(true)}
            style={{
              color: '#000',
              height: 46,
              width: '95%',
              paddingLeft: 10,
            }}
          />
          <TouchableOpacity onPress={() => fetchAutoSearch()}>
            <FastImage
              source={require('../../assets/img/icon_search_black.png')}
              style={feedListStyles.iconSerch}
            />
          </TouchableOpacity>
        </TouchableOpacity>
        {/*tag*/}
        <View style={feedListStyles.tagArea}>
          <TouchableOpacity style={feedListStyles.tag}>
            <Text style={feedListStyles.tagText}>{t(t('common:all'))}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={feedListStyles.tag}>
            <Text style={feedListStyles.tagText}>
              #{t('common:uniqueHotel')}
            </Text>
          </TouchableOpacity>
        </View>
      </>
    );
  };
  const renderFooter = () => {
    return (
      <>
        <View style={layoutStyles.centerH}>
          <View style={feedListStyles.listTop}>
            {/*list count 리스트 수*/}
            <View style={[textStyles.listCount, feedListStyles.listCount]}>
              <Text
                style={[
                  textStyles.listCountText,
                  feedListStyles.listCountText,
                ]}>
                {t('common:feedsRetrieved')}
              </Text>
              <Text
                style={[
                  textStyles.listCountText,
                  textStyles.listCountPoint,
                  textStyles.point,
                ]}>
                {feedListResponse?.totalCnt}
                {t('common:listCount')}
              </Text>
            </View>
            {/*list sort*/}
            {/* <View
              style={[buttonStyles.dropdownWrap, feedListStyles.listTopDrop]}>
              <Dropdown
                label={t('common:byPopularity')}
                data={data}
                onSelect={setSelected}
                dropdownStyle={feedListStyles.dropdownStyle}
                style={feedListStyles.dropdown}
              />
            </View> */}
          </View>
          {/*Fedd list*/}
          <View style={feedListStyles.feedWrap}>
            {/*list item*/}
            <FlatList
              data={feedListLoading && page == 1 ? null : feedList}
              keyExtractor={item => item?.feed_id}
              numColumns={2}
              showsVerticalScrollIndicator={false}
              renderItem={({item}) => (
                <FeedItem
                  height={200}
                  line={2}
                  item={item}
                  view_by={'feeds'}
                  route={c_route ? c_route : 'Feed'}
                  feedType={{
                    width: feedList.length > 1 ? '45%' : '65%',
                    marginRight: '5%',
                    marginBottom: '5%',
                  }}
                />
              )}
              ListEmptyComponent={
                feedListLoading ? (
                  <FeedListLoader />
                ) : (
                  <View
                    style={{
                      width: screenWidth / 1.1,
                    }}>
                    <EmptyComponent>{t('common:noFeed')}</EmptyComponent>
                  </View>
                )
              }
              onEndReachedThreshold={0.1}
              onEndReached={() => {
                feedListResponse?.tot_page === page ? null : onEndReached();
              }}
              ListFooterComponent={
                feedListLoading && page > 1 ? <FeedListLoader /> : null
              }
            />
          </View>
        </View>
      </>
    );
  };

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
      <View style={layoutStyles.containerBlack}>
        <Header title={t('common:feed')} route={'Tab1'} />
        {/* {feedListLoading ? (
          <FeedListLoader />
        ) : ( */}
        <FlatList
          ref={scrollRef}
          data={[]}
          showsVerticalScrollIndicator={false}
          renderItem={null}
          keyExtractor={(item, index) => index}
          refreshControl={
            <RefreshControl
              refreshing={false}
              onRefresh={onRefresh}
              title="Pull to refresh"
              tintColor={'#000'}
              titleColor="#fff"
            />
          }
          ListHeaderComponent={renderHeader()}
          ListFooterComponent={renderFooter()}
          ListEmptyComponent={
            feedListSearchLoading === true ? <FeedSearchLoader /> : null
          }
        />
        {/* )} */}
        {/*feed upload button*/}
        {!isKeyboardVisible && (
          <>
            <View style={feedListStyles.btnFeedUpWrap}>
              <ButtonComponent
                onPress={() => {
                  loginUser?.accessToken
                    ? c_route === 'Main'
                      ? navigation.navigate('UploadMain', {
                          screen: c_route ? c_route : 'Feed',
                        })
                      : c_route === 'MyActivity'
                      ? navigation.navigate('UploadActivity', {
                          screen: c_route ? c_route : 'Feed',
                        })
                      : navigation.navigate('Upload', {
                          screen: c_route ? c_route : 'Feed',
                        })
                    : setModalVisible(true);
                }}
                style={[buttonStyles.bgBlue, feedListStyles.btnFeedUp]}
                beforeIcon={require('../../assets/img/icon_feed.png')}
                beforeIconType={feedListStyles.btnFeedUpIcon}
                textType={[
                  buttonStyles.fontWhite,
                  feedListStyles.btnFeedUpText,
                ]}>
                {t('common:feed')}
                {'\n'}
                {t('common:upload')}
              </ButtonComponent>
            </View>
            <ButtonTop onPress={scrollTop} />
          </>
        )}

        <ModalComponent
          modalVisible={modalVisible}
          setModalVisible={setModalVisible}>
          <Text style={textStyles.modalText}>
            {t('common:feedWriteAfterLogin')}
          </Text>
          <View style={[buttonStyles.roomButton, buttonStyles.wrapSpace]}>
            <ButtonComponent
              title={t('common:doLogin')}
              style={[
                buttonStyles.bgBlue,
                buttonStyles.btnSm,
                buttonStyles.many,
              ]}
              textType={[buttonStyles.fontWhite, buttonStyles.font15]}
              onPress={() => {
                setModalVisible(false);
                navigation.navigate('Login', {
                  nav: 'FeedMain',
                  title: c_route ? c_route : 'Feed',
                });
              }}
            />
          </View>
        </ModalComponent>
      </View>
    </SafeAreaView>
  );
};

export default FeedList;
