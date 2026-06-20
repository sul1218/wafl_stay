import React, {useState, useRef, useMemo, useCallback, useEffect} from 'react';
import {
  View,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Text,
  Image,
  AppState,
  Pressable,
  StatusBar,
  Platform,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import Video from 'react-native-video';
import {useFocusEffect} from '@react-navigation/native';
import ProgressBar from 'react-native-progress/Bar';
import {useTranslation} from 'react-i18next';

import layoutStyles from '../../../../assets/styles/layout';
import buttonStyles from '../../../../assets/styles/button';
import modalStyles from '../../../../assets/styles/modal';
import feedVStyles from '../../../../assets/styles/feedVideo'; //feedVideo styles

import ButtonComponent from '../../../../components/Inc/ButtonComponent';
import FullImg from '../../../../components/Inc/fullImgComponent'; //profile img
import ModalComponent from '../../../../components/Inc/Modal'; //Modal
import Review from '../../_Review';
import Follow from '../../_Follow';
import Report from '../../_Report';
import Share from '../../_Share';
import MoreHotel from '../../_MoreHotel';
import {useDispatch, useSelector} from 'react-redux';
import {feedCreators} from '../../redux/feed.action';
import {useNavigation} from '@react-navigation/native';
import AntDesign from 'react-native-vector-icons/FontAwesome';
import textStyles from '../../../../assets/styles/text';
import FastImage from 'react-native-fast-image';
import {NewModalComopnent} from '../../../../components/Inc/NewModalComopnent';
import {loginCreators} from '../../../Member/Login/redux/login.action';
import VideoProgressBar from '../../../../components/Inc/VideoProgressBar';
import {getStatusBarHeight} from 'react-native-status-bar-height';

const ShortItem = props => {
  const {t, i18n} = useTranslation();
  const selectedLanguageCode = i18n.language;
  const StatusBarHeight =
    Platform.OS === 'ios'
      ? getStatusBarHeight(true) + 30
      : StatusBar.currentHeight;
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const [modalVisible, setModalVisible] = useState(false);
  const [modalVisibleReview, setmodalVisibleReview] = useState(false);
  const [modalVisibleFollow, setmodalVisibleFollow] = useState(false);
  const [modalVisibleShare, setmodalVisibleShare] = useState(false);
  const [modalVisibleHotel, setmodalVisibleHotel] = useState(false);
  const [isplay, setIsPlay] = useState(false);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [feedId, setFeedId] = useState(0);
  const [count, setCcount] = useState(0);
  const windowWidth = Dimensions.get('window').width;
  const windowheight = Dimensions.get('window').height;
  const fnOpenModalReview = seq => {
    setFeedId(seq);
    setmodalVisibleReview(true);
  };
  const fnOpenModalFollow = () => {
    setmodalVisibleFollow(true);
  };
  const fnOpenModalShare = () => {
    setmodalVisibleShare(true);
  };
  const fnOpenModalHotel = () => {
    setmodalVisibleHotel(true);
  };
  const handleCloseModal = () => {
    setmodalVisibleHotel(false);
  };
  const {item, layout, muteVideo, screen, index} = props;
  const itemHotelId = useMemo(() => item?.feed_hotel?.hotel_id, [item]);

  const player = useRef(null);
  const handleProgressPress = e => {
    const position = e?.nativeEvent?.locationX;
    const newProgress =
      parseFloat(position / 250) * videoPlaying?.item?.feed_duration;
    player.current.seek(newProgress);
  };

  const handleProgress = progress => {
    setProgress(
      parseFloat(progress?.currentTime) /
        parseFloat(videoPlaying?.item?.feed_duration),
    );
  };
  useFocusEffect(
    useCallback(() => {
      setPaused(false);
      return () => {
        setPaused(true);
      };
    }, []),
  );
  useEffect(() => {
    const handleAppStateChange = nextAppState => {
      if (nextAppState === 'background') {
        // App has gone into the background
        setIsPlay(true);
      } else if (nextAppState === 'active') {
        // App has come back from background
        setIsPlay(false);
      }
    };

    AppState?.addEventListener('change', handleAppStateChange);

    return () => {
      AppState?.removeEventListener('change', handleAppStateChange);
    };
  }, []);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      setIsPlay(false);
    });

    return unsubscribe;
  }, [navigation]);

  useEffect(() => {
    setCcount(item?.feed_comments);
  }, [item?.feed_comments]);
  const handleEnd = () => {
    setProgress(0);
    player.current.seek(0);
  };

  const {loginUser, userDetails} = useSelector(state => state.user);
  const {videoPlaying} = useSelector(state => state.feedStates);
  const onLiked = id => {
    dispatch(
      feedCreators.feedFavorite({
        data: id,
      }),
    );
  };
  const onNearByHotels = id => {
    dispatch(
      feedCreators.feedNearby({
        data: id,
        lang: selectedLanguageCode,
      }),
    );
    fnOpenModalHotel();
  };
  useEffect(() => {
    loginUser?.accessToken ? dispatch(loginCreators.userInfo()) : null;
  }, [loginUser]);

  return useMemo(
    () => (
      <>
        <View style={[feedVStyles.container, layoutStyles.flex1]}>
          {/* hotel info */}
          <View
            style={[
              feedVStyles.hotelAreaBackButton,
              {marginTop: Platform.OS === 'android' ? 15 : StatusBarHeight},
            ]}>
            <TouchableOpacity
              style={feedVStyles.backIconView}
              onPress={() => navigation.goBack()}>
              <FastImage
                source={require('../../../../assets/img/btn_back.png')}
                style={feedVStyles.btnBackIcon}
              />
            </TouchableOpacity>
          </View>
          <View
            style={[
              feedVStyles.hotelArea,
              {
                marginTop:
                  Platform.OS === 'android' ? 35 : StatusBarHeight + 20,
              },
            ]}>
            <FullImg
              source={{uri: item?.feed_hotel?.hotel_thumb}}
              style={feedVStyles.hotelThumb}
            />
            <View style={feedVStyles.hotelTextWrap}>
              <Text
                style={[feedVStyles.hotelText, feedVStyles.hotelName]}
                numberOfLines={1}
                ellipsizeMode="tail">
                {item?.feed_hotel?.hotel_name}
              </Text>

              <View style={feedVStyles.hotelGradeWrap}>
                <FastImage
                  source={require('../../../../assets/img/icon_thumb_white.png')}
                  style={feedVStyles.iconRecent}
                />
                <Text style={[feedVStyles.hotelText, feedVStyles.hotelGrade]}>
                  {item?.feed_hotel?.hotel_rate}
                </Text>
              </View>
            </View>
            <View style={feedVStyles.hotelBtnArea}>
              <ButtonComponent
                title={t('common:viewHotelDetails')}
                style={[
                  buttonStyles.bgBlue,
                  buttonStyles.shapeOval,
                  feedVStyles.hotelBtn,
                ]}
                textType={[buttonStyles.fontWhite, feedVStyles.hotelBtnFont]}
                onPress={() => {
                  screen === 'Main'
                    ? navigation.navigate('HDetail', {
                        hotel_id: item?.feed_hotel?.hotel_id,
                        screen: screen,
                      })
                    : screen === 'Feed'
                    ? navigation.navigate('HDetailFeed', {
                        hotel_id: item?.feed_hotel?.hotel_id,
                        screen: screen,
                      })
                    : screen === 'MyActivity'
                    ? navigation.navigate('HDetailActivity', {
                        hotel_id: item?.feed_hotel?.hotel_id,
                        screen: screen,
                      })
                    : null,
                    setIsPlay(true);
                }}
              />
              <ButtonComponent
                title={t('common:viewNearbyHotels')}
                style={[
                  buttonStyles.lineWhite,
                  buttonStyles.shapeOval,
                  feedVStyles.hotelBtn,
                ]}
                textType={[buttonStyles.fontWhite, feedVStyles.hotelBtnFont]}
                onPress={() => onNearByHotels(item?.feed_id)}
              />
            </View>
          </View>
          {/* Button */}

          <Pressable
            onPress={() => {
              setIsPlay(!isplay), setPaused(!paused);
            }}>
            {isplay === false &&
            item?.feed_id === videoPlaying?.feedId ? null : (
              <View
                style={[
                  feedVStyles.IconBtn,
                  {
                    position: 'absolute',
                    justifyContent: 'center',
                    alignItems: 'center',
                    zIndex: 900,
                    width: '100%',
                    height: '100%',
                  },
                ]}>
                <Image
                  source={require('../../../../assets/img/icon_play_white.png')}
                  style={feedVStyles.iconStop}
                />
              </View>
            )}
            <View style={feedVStyles.IconBtnArea}>
              {/*like*/}
              <TouchableOpacity
                style={feedVStyles.IconBtn}
                onPress={() => {
                  loginUser?.accessToken
                    ? onLiked(item?.feed_id)
                    : setModalVisible(true);
                }}>
                {item?.this_favor ? (
                  <AntDesign name="heart" size={30} color="#2c40ff" />
                ) : (
                  <AntDesign name="heart-o" size={30} color="#fff" />
                )}

                <Text style={feedVStyles.iconBtnText}>{item?.feed_favor}</Text>
              </TouchableOpacity>
              {/* review */}
              <TouchableOpacity
                style={feedVStyles.IconBtn}
                onPress={() => {
                  fnOpenModalReview(item?.feed_id);
                }}>
                <Image
                  style={feedVStyles.iconReview}
                  source={require('../../../../assets/img/icon_review.png')}
                />
                <Text style={feedVStyles.iconBtnText}>{count}</Text>
              </TouchableOpacity>
              {/* share */}
              <TouchableOpacity
                style={feedVStyles.IconBtn}
                onPress={fnOpenModalShare}>
                <Image
                  style={feedVStyles.iconShare}
                  source={require('../../../../assets/img/icon_share_white.png')}
                />
              </TouchableOpacity>
              {/* follow */}
              {userDetails?.user_seq === item?.feed_writer?.user_seq ? null : (
                <TouchableOpacity
                  style={feedVStyles.IconBtn}
                  onPress={() => {
                    loginUser?.accessToken
                      ? fnOpenModalFollow()
                      : setModalVisible(true);
                  }}>
                  <Image
                    style={feedVStyles.iconFollow}
                    source={require('../../../../assets/img/icon_follow.png')}
                  />
                </TouchableOpacity>
              )}
              {/* Profile Pic */}
              <TouchableOpacity
                style={feedVStyles.IconBtn}
                onPress={() => {
                  props?.screen === 'Main'
                    ? navigation.navigate('mainUserPage', {
                        feedUpload: true,
                        user_seq: item?.feed_writer?.user_seq,
                        route: props?.screen,
                      })
                    : props?.screen === 'MyActivity'
                    ? navigation.navigate('activityUserPage', {
                        feedUpload: true,
                        user_seq: item?.feed_writer?.user_seq,
                        route: props?.screen,
                      })
                    : props?.screen === 'Feed'
                    ? navigation.navigate('feedUserPage', {
                        feedUpload: true,
                        user_seq: item?.feed_writer?.user_seq,
                        route: props?.screen,
                      })
                    : null,
                    setIsPlay(true);
                }}>
                <FastImage
                  style={feedVStyles.iconprofile}
                  source={{uri: item?.feed_writer?.profile_img}}
                />
              </TouchableOpacity>
            </View>
            {/* feed info */}
            <View style={feedVStyles.feedInfo}>
              <View style={feedVStyles.feedInfoText}>
                <Text
                  style={feedVStyles.title}
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  {item?.feed_desc}
                </Text>
                <View style={feedVStyles.rowTag}>
                  {item?.feed_tag?.map(item => {
                    return (
                      <Text
                        style={feedVStyles.tag}
                        numberOfLines={1}
                        ellipsizeMode="tail">
                        #{item}
                      </Text>
                    );
                  })}
                </View>
              </View>
            </View>
            {/* video control */}
            <View style={feedVStyles.control}>
              <TouchableWithoutFeedback onPress={handleProgressPress}>
                <View style={feedVStyles.controlBar}>
                  <VideoProgressBar
                    progress={progress}
                    progressColor="#2c40ff" // Replace this with the color you want for the progress bar
                    progressWidth={windowWidth * 0.9} // Set the desired width of the progress bar
                    progressHeight={10} // Set the desired height of the progress bar
                    circleSize={20} // Set the desired size of the small circle
                    circleColor="#fff" // Replace this with the color you want for the small circle
                    onHandlePress={handleProgressPress}
                  />
                </View>
              </TouchableWithoutFeedback>
            </View>
            <View style={feedVStyles.bg} />
            <View style={{justifyContent: 'center', alignItems: 'center'}}>
              {videoPlaying?.item?.feed_id === item?.feed_id ? (
                <>
                  {progress === 0 && Platform.OS === 'android' ? (
                    <ActivityIndicator
                      style={{
                        position: 'absolute',
                        top: windowheight / 2 - 30,
                        zIndex: 999,
                      }}
                      color="#fff"
                      size={'large'}
                    />
                  ) : null}
                  <Video
                    source={{
                      uri: videoPlaying?.item?.feed_uri,
                    }}
                    style={{
                      width: layout.width,
                      height: layout.height,
                      backgroundColor: '#000000',
                    }}
                    ref={player}
                    paused={paused ? true : false}
                    resizeMode={'contain'}
                    repeat={true}
                    onAnimatedValueUpdate={() => {}}
                    muted={
                      item?.feed_id === videoPlaying?.feedId && !muteVideo
                        ? false
                        : true
                    }
                    onProgress={handleProgress}
                    onEnd={handleEnd}
                    ignoreSilentSwitch={'ignore'}
                  />
                </>
              ) : (
                <View
                  style={{
                    width: layout.width,
                    height: layout.height,
                    backgroundColor: '#000000',
                  }}></View>
              )}
            </View>
          </Pressable>
          {/* review */}

          <NewModalComopnent
            modalVisible={modalVisibleReview}
            setModalVisible={setmodalVisibleReview}
            onClose={() => setmodalVisibleReview(false)}
            modalAlign={modalStyles.bottom}
            modalType={modalStyles.bottomView}>
            <Review itemId={feedId} setCcount={setCcount} />
          </NewModalComopnent>
          {/* follow */}
          <ModalComponent
            modalVisible={modalVisibleFollow}
            setModalVisible={setmodalVisibleFollow}
            onClose={() => setmodalVisibleFollow(false)}
            modalAlign={modalStyles.bottom}
            modalType={modalStyles.bottomView}>
            <Follow item={item} setmodalVisibleFollow={setmodalVisibleFollow} />
          </ModalComponent>

          {/* report */}
          <ModalComponent
            modalAlign={modalStyles.bottom}
            modalType={modalStyles.bottomView}>
            <Report />
          </ModalComponent>

          {/* share */}
          <ModalComponent
            modalVisible={modalVisibleShare}
            onClose={() => setmodalVisibleShare(false)}
            setModalVisible={setmodalVisibleShare}
            modalAlign={modalStyles.bottom}
            modalType={modalStyles.bottomView}>
            <Share
              Feed={{
                dis: false,
                item: item,
                feedId: item.feed_id,
                hotelId: item?.feed_hotel.hotel_id,
              }}
              setmodalVisibleShare={setmodalVisibleShare}
            />
          </ModalComponent>

          <ModalComponent
            modalVisible={modalVisible}
            onClose={() => setModalVisible(false)}
            setModalVisible={setModalVisible}>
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
                  setModalVisible(false);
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
                onPress={() =>
                  navigation.navigate('Tab1', {
                    screen: 'Login',
                    params: {
                      nav: 'FeedVideo',
                      title: {
                        dis: true,
                        feedId: item.feed_id,
                        hotelId: item?.feed_hotel?.[0]?.hotel_id,
                      },
                    },
                  })
                }
              />
            </View>
          </ModalComponent>

          {/* more hotel */}
          <ModalComponent
            modalVisible={modalVisibleHotel}
            setModalVisible={setmodalVisibleHotel}
            onClose={handleCloseModal}
            modalAlign={modalStyles.bottom}
            modalType={modalStyles.bottomView}>
            <MoreHotel
              modalClose={handleCloseModal}
              screen={screen}
              setIsPlay={setIsPlay}
            />
          </ModalComponent>
        </View>
      </>
    ),
    [item, isplay, feedId, itemHotelId, onLiked],
  );
};

export default ShortItem;
