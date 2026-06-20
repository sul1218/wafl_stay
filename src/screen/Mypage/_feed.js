import React, {useState} from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import {useTranslation} from 'react-i18next';
import {Var} from '../../assets/styles/var';
import layoutStyles from '../../assets/styles/layout';
import textStyles from '../../assets/styles/text';
import {useDispatch, useSelector} from 'react-redux';
import buttonStyles from '../../assets/styles/button';
import Text from '../../components/Inc/TextComponent';
import ModalComponent from '../../components/Inc/Modal'; //Modal
import ButtonComponent from '../../components/Inc/ButtonComponent';
import {useNavigation} from '@react-navigation/native';
import FastImage from 'react-native-fast-image';
import {myPageCreators} from './redux/myPage.action';

const Feed = props => {
  const [modalVisible, setModalVisible] = useState(false);
  const {userDetails} = useSelector(state => state.user);
  const {deleteFeedLoading} = useSelector(state => state?.loadingStates);

  const fnOpenModal = () => {
    setModalVisible(true);
  };
  const {t, i18n} = useTranslation();
  const selectedLanguageCode = i18n.language;
  const navigation = useNavigation();
  const [feedSeq, setFeedSeq] = useState();
  const dispatch = useDispatch();
  let item = props.item;
  const view_by =
    props?.user_seq === userDetails?.user_seq || props?.checkCondition
      ? 'mypage'
      : 'yourpage';

  const deleteFeed = () => {
    dispatch(
      myPageCreators.deleteFeed({
        lang: selectedLanguageCode,
        condition: props?.checkCondition,
        user_seq: props?.user_seq,
        api_body: {
          feed_seq: feedSeq,
        },
      }),
    );
  };

  return (
    <View style={[{height: 114, overflow: 'hidden'}, props.feedType]}>
      <TouchableOpacity
        style={styles.feedImgWrap}
        onPress={() => {
          props?.userScreen === 'Main'
            ? navigation.navigate('FeedVideoMain', {
                feedId: item?.feed_id,
                hotelId: item?.feed_hotel?.hotel_id,
                item: item,
                view_by: view_by,
                screen: props?.userScreen,
              })
            : props?.userScreen === 'Feed'
            ? navigation.navigate('FeedVideo', {
                feedId: item?.feed_id,
                hotelId: item?.feed_hotel?.hotel_id,
                item: item,
                view_by: view_by,
                screen: props?.userScreen,
              })
            : props?.route === 'MyActivity'
            ? navigation.navigate('FeedVideo', {
                feedId: item?.feed_id,
                hotelId: item?.feed_hotel?.hotel_id,
                item: item,
                view_by: view_by,
                screen: props?.route,
              })
            : null;
        }}>
        <FastImage
          source={{uri: item?.feed_thumb}}
          style={[
            styles.feedThumb,
            {
              height: props.height,
              aspectRatio: props?.aspectRatio ? 1 / 1 : null,
            },
          ]}
        />
        {props?.user_seq === userDetails?.user_seq || props?.checkCondition ? (
          <>
            <FastImage
              source={require('../../assets/img/bg_gradient.png')}
              style={styles.feedGradient}
            />
            <FastImage
              source={require('../../assets/img/bg_gradient.png')}
              style={styles.feedGradientBottom}
            />

            <View style={styles.feedInfo}>
              <View style={styles.feedInfoTop}>
                <FastImage
                  source={require('../../assets/img/icon_file.png')}
                  style={styles.iconTop}
                />
                <FastImage
                  source={require('../../assets/img/icon_movie.png')}
                  style={styles.iconTop}
                />
                <View style={[styles.iconRightWrap]}>
                  <TouchableOpacity
                    onPress={() =>
                      navigation.navigate('FeedUpdate', {
                        feed_seq: item?.feed_id,
                        screen: 'MyActivity',
                      })
                    }>
                    <FastImage
                      source={require('../../assets/img/icon_edit_feed.png')}
                      style={styles.iconTop2}
                    />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => {
                      fnOpenModal(), setFeedSeq(item?.feed_id);
                    }}>
                    <FastImage
                      source={require('../../assets/img/icon_del_white.png')}
                      style={styles.iconTop2}
                    />
                  </TouchableOpacity>
                </View>
              </View>
              <View style={styles.feedInfoBottom}>
                <View style={layoutStyles.flexRowCenter}>
                  <FastImage
                    source={require('../../assets/img/icon_like_full.png')}
                    style={styles.iconFeedLikes}
                  />
                  <Text style={styles.feedLikesTxt}>{item?.feed_favor}</Text>
                </View>
                <View style={[layoutStyles.flexRowCenter, styles.iconRight]}>
                  <FastImage
                    source={require('../../assets/img/icon_take.png')}
                    style={styles.iconFeedLikes1}
                  />
                  <Text style={styles.feedLikesTxt}>
                    {item.reservation_cnt}
                  </Text>
                </View>
              </View>
            </View>
          </>
        ) : null}
      </TouchableOpacity>
      {/*alert 알럿 */}
      <ModalComponent
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}>
        <Text style={textStyles.modalText}>{t('common:feedDeletTxt')}</Text>
        <View style={[buttonStyles.wrap, buttonStyles.wrapSpace]}>
          <ButtonComponent
            title={t('common:cancel')}
            style={[
              buttonStyles.lineBlue,
              buttonStyles.btnSm,
              buttonStyles.many,
            ]}
            textType={[
              buttonStyles.fontBlack,
              buttonStyles.fontBlue,
              buttonStyles.font15,
            ]}
            onPress={() => setModalVisible(!modalVisible)}
          />
          <ButtonComponent
            title={
              deleteFeedLoading ? (
                <ActivityIndicator size={'small'} color={'#fff'} />
              ) : (
                t('common:delete')
              )
            }
            onPress={() => deleteFeed()}
            style={[buttonStyles.bgBlue, buttonStyles.btnSm, buttonStyles.many]}
            textType={[buttonStyles.fontWhite, buttonStyles.font15]}
          />
        </View>
      </ModalComponent>
    </View>
  );
};

const styles = StyleSheet.create({
  //item
  feedImgWrap: {
    position: 'relative',
  },
  feedItem: {
    marginRight: '5',
    marginBottom: '5',
  },
  feedThumb: {
    width: '100%',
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
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  iconTop: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
  iconTop2: {
    width: 15,
    height: 16,
    resizeMode: 'contain',
    marginLeft: 5,
  },
  feedGradient: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: '100%',
    height: 114,
    resizeMode: 'cover',
    borderRadius: 0,
    transform: [{rotate: '180deg'}],
  },
  feedGradientBottom: {
    position: 'absolute',
    left: 0,
    bottom: 0,
    width: '100%',
    height: 114,
    resizeMode: 'cover',
    //borderRadius: 18,
  },
  feedInfoBottom: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    position: 'absolute',
    left: 0,
    bottom: 0,
    width: '100%',
    padding: 10,
  },
  iconFeedLikes: {
    width: 17,
    height: 16,
    resizeMode: 'contain',
  },
  iconFeedLikes1: {
    width: 15,
    height: 17,
    resizeMode: 'contain',
  },
  feedLikesTxt: {
    fontSize: 13,
    fontFamily: Var.defaultFontMedium,
    lineHeight: 16,
    letterSpacing: 0,
    color: '#fff',
    marginLeft: 4,
  },
  iconRightWrap: {
    flexDirection: 'row',
    marginLeft: 'auto',
  },
});

export default Feed;
