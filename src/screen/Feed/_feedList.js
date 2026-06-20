import React, {useState} from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Image,
  Pressable,
} from 'react-native';
import {Var} from '../../assets/styles/var';
import Text from '../../components/Inc/TextComponent';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import FastImage from 'react-native-fast-image';
import {useDispatch, useSelector} from 'react-redux';
import {feedCreators} from './redux/feed.action';
import AntDesign from 'react-native-vector-icons/FontAwesome';
import {NewModalComopnent} from '../../components/Inc/NewModalComopnent';
import ButtonComponent from '../../components/Inc/ButtonComponent';
import buttonStyles from '../../assets/styles/button';
import textStyles from '../../assets/styles/text';
import {hotelDetailCreators} from '../Reserve/HotelDetail/redux/hotelDetail.action';

const FeedList = props => {
  const [modalVisible, setModalVisible] = useState(false);
  const {loginUser} = useSelector(state => state.user);
  const {t} = useTranslation();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  let item = props?.item;
  const onLiked = id => {
    props?.view_by !== 'hotel'
      ? dispatch(
          feedCreators.feedListFavorite({
            data: id,
          }),
        )
      : dispatch(
          hotelDetailCreators.hotelFeedsFavourite({
            data: id,
          }),
        );
  };
  return (
    <>
      <View style={[styles.feedItem, props?.feedType]}>
        <TouchableOpacity
          style={styles.feedImgWrap}
          onPress={() => {
            props?.route === 'Main'
              ? navigation.navigate('FeedVideoMain', {
                  feedId: item?.feed_id ? item?.feed_id : item?.feed_seq,
                  hotelId: item?.feed_hotel?.hotel_id,
                  item: item,
                  view_by: props?.view_by,
                  screen: props?.route,
                })
              : props?.route === 'Reserve'
              ? navigation.navigate('FeedVideoReserve', {
                  feedId: item?.feed_id ? item?.feed_id : item?.feed_seq,
                  hotelId: item?.feed_hotel?.hotel_id,
                  item: item,
                  screen: props?.route,
                  view_by: props?.view_by,
                })
              : props?.route === 'MyActivity'
              ? navigation.navigate('FeedVideo', {
                  feedId: item?.feed_id ? item?.feed_id : item?.feed_seq,
                  hotelId: item?.feed_hotel?.hotel_id,
                  item: item,
                  screen: props?.route,
                  view_by: props?.view_by,
                })
              : navigation.navigate('FeedVideo', {
                  feedId: item?.feed_id ? item?.feed_id : item?.feed_seq,
                  hotelId: item?.feed_hotel?.hotel_id,
                  item: item,
                  screen: props?.route,
                  view_by: props?.view_by,
                });
          }}>
          <FastImage
            source={{uri: item?.feed_thumb}}
            style={[styles.feedThumb, {height: props?.height}]}
          />
          <FastImage
            source={require('../../assets/img/bg_gradient.png')}
            style={styles.feedGradient}
          />
          <View style={styles.feedInfo}>
            {/* Type1 - Original design */}
            <View style={styles.feedInfoTop}>
              <FastImage
                source={{
                  uri: item?.feed_hotel?.hotel_thumb
                    ? item?.feed_hotel?.hotel_thumb
                    : item?.hotel_thumb,
                }}
                style={styles.imgFeedInfo}
              />
              <Text
                style={styles.imgFeedInfoTxt}
                numberOfLines={props.line}
                ellipsizeMode="tail">
                {item?.feed_hotel?.hotel_name
                  ? item?.feed_hotel?.hotel_name
                  : item?.hotel_name}
              </Text>
            </View>
            {/* Type2 - New design (for Main page) */}
            <View style={styles.feedInfoTopBg}>
              <Image
                source={require('../../assets/img/icon_locate_white.png')}
                style={styles.iconFeedLocate}
              />
              <Text
                style={styles.feedTopTxt}
                numberOfLines={1}
                ellipsizeMode="tail">
                {item?.feed_hotel?.hotel_name
                  ? item?.feed_hotel?.hotel_name
                  : item?.hotel_name}
              </Text>
            </View>
            <View style={styles.feedPlay}>
              <Image
                source={require('../../assets/img/icon_play_circle_white.png')}
                style={styles.feedPlayIcon}
              />
            </View>
            <View style={styles.feedInfoBottom}>
              {/* <Text style={styles.feedTit}>{item?.feed_title}</Text> */}
              <TouchableOpacity
                style={styles.feedLikes}
                onPress={() => {
                  loginUser?.accessToken
                    ? onLiked(item?.feed_seq ? item?.feed_seq : item?.feed_id)
                    : setModalVisible(true);
                }}>
                {item?.this_favor ? (
                  <AntDesign name="heart" size={20} color="#2c40ff" />
                ) : (
                  <AntDesign name="heart-o" size={20} color="#fff" />
                )}
                <Text style={styles.feedLikesTxt}>{item?.feed_favor}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity>
        <Pressable
          onPress={() => {
            props?.route === 'Main'
              ? navigation.navigate('mainUserPage', {
                  feedUpload: true,
                  user_seq: item?.feed_writer?.user_seq,
                  route: props?.route,
                })
              : props?.route === 'MyActivity'
              ? navigation.navigate('activityUserPage', {
                  feedUpload: true,
                  user_seq: item?.feed_writer?.user_seq,
                  route: props?.route,
                })
              : props?.route === 'Feed'
              ? navigation.navigate('feedUserPage', {
                  feedUpload: true,
                  user_seq: item?.feed_writer?.user_seq,
                  route: props?.route,
                })
              : null;
          }}
          style={styles.feedProfile}>
          <FastImage
            source={{uri: item?.feed_writer?.profile_img}}
            style={styles.imgFeedProfile}
          />
          <Text style={styles.feedProfileTxt} numberOfLines={1}>
            {item?.feed_writer?.nick_name}
          </Text>

          <FastImage
            source={require('../../assets/img/icon_arrow_circle_white.png')}
            style={styles.iconFeedView}
          />
        </Pressable>
      </View>
      <NewModalComopnent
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
            style={[buttonStyles.bgBlue, buttonStyles.btnSm, buttonStyles.many]}
            textType={[buttonStyles.fontWhite, buttonStyles.font15]}
            onPress={() =>
              navigation.navigate('Tab1', {
                screen: 'Login',
                params: {
                  nav: 'FeedVideo',
                  feedId: item.feed_id,
                  hotelId: item?.feed_hotel?.hotel_id,
                  item: item,
                  screen: props?.route ? props?.route : '',
                  view_by: props?.view_by,
                },
              })
            }
          />
        </View>
      </NewModalComopnent>
    </>
  );
};

const styles = StyleSheet.create({
  //item
  feedImgWrap: {
    position: 'relative',
  },
  feedItem: {
    borderRadius: 18,
    backgroundColor: '#222133',
    overflow: 'hidden',
  },
  feedThumb: {
    width: '100%',
    // borderRadius: 18,
  },
  feedInfo: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: '100%',
    height: '100%',
  },
  feedInfoTop: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    padding: 14,
  },
  feedInfoTopBg: {
    justifyContent: 'flex-start',
    alignItems: 'center',
    flexDirection: 'row',
    margin: 10,
    paddingHorizontal: 10,
    paddingVertical: 4,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: 20,
  },
  feedGradient: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: '100%',
    height: 140,
    resizeMode: 'cover',
    borderRadius: 18,
    transform: [{rotate: '180deg'}],
  },
  imgFeedInfo: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
    borderRadius: 8,
  },
  iconFeedLocate: {
    width: 8,
    height: 10,
    resizeMode: 'contain',
    marginRight: 4,
  },
  feedTopTxt: {
    fontSize: 12,
    letterSpacing: -0.7,
    color: '#fff',
  },
  imgFeedInfoTxt: {
    flex: 1,
    marginLeft: 8,
    fontSize: 15,
    fontFamily: Var.defaultFontBold,
    lineHeight: 18,
    letterSpacing: -0.7,
    color: '#fff',
  },
  feedInfoBottom: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    position: 'absolute',
    left: 0,
    bottom: 0,
    width: '100%',
    padding: 14,
  },
  feedTit: {
    flex: 1,
    fontSize: 15,
    lineHeight: 20,
    letterSpacing: 0,
    color: '#fff',
  },
  feedLikes: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    marginLeft: 'auto',
  },
  iconFeedLikes: {
    width: 26,
    height: 24,
  },
  feedLikesTxt: {
    fontSize: 18,
    fontWeight: '500',
    lineHeight: 24,
    letterSpacing: 0,
    color: '#fff',
    marginLeft: 6,
  },
  feedProfile: {
    paddingVertical: 6,
    paddingHorizontal: 8,
    alignItems: 'center',
    flexDirection: 'row',
  },
  imgFeedProfile: {
    width: 30,
    height: 30,
    borderRadius: 100,
  },
  feedProfileTxt: {
    flex: 1,
    marginLeft: 6,
    fontSize: 14,
    lineHeight: 18,
    letterSpacing: 0,
    color: '#c9c9c9',
  },
  feedPlay: {
    zIndex: 999,
    top: '50%',
    marginTop: -15,
    left: '50%',
    marginLeft: -15,
    position: 'absolute',
  },
  feedPlayIcon: {
    resizeMode: 'contain',
    width: 36,
    height: 36,
  },
  iconFeedView: {
    resizeMode: 'contain',
    width: 20,
    height: 20,
    marginLeft: 10,
  },
});

export default FeedList;
