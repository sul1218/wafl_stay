import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import {useTranslation} from 'react-i18next';
import layoutStyles from '../../../../assets/styles/layout';
import buttonStyles from '../../../../assets/styles/button';
import menuStyles from '../../../../assets/styles/menu';
import textStyles from '../../../../assets/styles/text';
import myStyles from '../../../../assets/styles/mypage';
import Text from '../../../../components/Inc/TextComponent';
import ButtonComponent from '../../../../components/Inc/ButtonComponent';
import ModalComponent from '../../../../components/Inc/Modal'; //Modal
import FullImg from '../../../../components/Inc/fullImgComponent';
import ButtonTop from '../../../../components/Inc/ButtonTop';
import FastImage from 'react-native-fast-image';
import {useNavigation} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import {feedCreators} from '../../../Feed/redux/feed.action';
import {myPageCreators} from '../../redux/myPage.action';

const MyFollow = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const [modalVisible, setModalVisible] = useState(false);
  const [userId, setUserId] = useState(0);
  const [follower, setFollower] = useState(false);
  const [follow, setFollow] = useState(true);
  const fnOpenModal = itemsId => {
    setModalVisible(true);
    setUserId(itemsId);
  };
  const scrollRef = useRef(); // Create scrollRef constant
  const scrollTop = () => {
    scrollRef.current.scrollTo({
      x: 0, // Required
      y: 0, // Required
      animated: true,
    });
  };
  const {t, i18n} = useTranslation();
  const selectedLanguageCode = i18n.language;
  const {feedFollow, feedFollower} = useSelector(state => state?.userPage);
  const {feedFollowerDeleteLoading} = useSelector(
    state => state?.loadingStates,
  );
  useEffect(() => {
    dispatch(
      myPageCreators.feedFollowList({
        lang: selectedLanguageCode,
      }),
    );
  }, [feedFollowerDeleteLoading]);
  const onFollow = itemId => {
    dispatch(
      feedCreators.feedFollowerDelete({
        data: itemId,
        lang: selectedLanguageCode,
      }),
    );

    setModalVisible(false);
  };

  // onPress={() => {
  //         props?.route === 'Main'
  //           ? navigation.navigate('mainUserPage', {
  //               feedUpload: true,
  //               user_seq: item?.feed_writer?.user_seq,
  //             })
  //           : props?.route === 'LikeList'
  //           ? navigation.navigate('activityUserPage', {
  //               feedUpload: true,
  //               user_seq: item?.feed_writer?.user_seq,
  //             })
  //           : props?.route === 'Feed'
  //           ? navigation.navigate('feedUserPage', {
  //               feedUpload: true,
  //               user_seq: item?.feed_writer?.user_seq,
  //             })
  //           : null;
  //       }}

  return (
    <SafeAreaView style={layoutStyles.container}>
      <ScrollView ref={scrollRef}>
        <View style={layoutStyles.pageBottom}>
          {/* data list */}
          <View style={[layoutStyles.centerPadding]}>
            <View
              style={[
                buttonStyles.roomButton,
                buttonStyles.wrapSpace,
                myStyles.btnWrap,
              ]}>
              <ButtonComponent
                style={[
                  follower ? buttonStyles.bgBlue : buttonStyles.lineBlack,
                  buttonStyles.btnXs,
                  buttonStyles.btn2,
                ]}
                onPress={() => {
                  setFollower(true);
                  setFollow(false);
                }}
                title={`${t('common:Following')} ${feedFollower?.totalCnt}`}
                textType={[
                  follower ? buttonStyles.fontWhite : buttonStyles.fontBlack,
                  buttonStyles.font13,
                ]}
              />
              <ButtonComponent
                style={[
                  follower ? buttonStyles.lineBlack : buttonStyles.bgBlue,
                  buttonStyles.btnXs,
                  buttonStyles.btn2,
                ]}
                onPress={() => {
                  setFollow(true);
                  setFollower(false);
                }}
                title={`${t('common:followers')} ${feedFollow?.totalCnt}`}
                textType={[
                  follower ? buttonStyles.fontBlack : buttonStyles.fontWhite,
                  buttonStyles.font13,
                ]}
              />
            </View>
            {follower ? (
              <FlatList
                data={feedFollower?.dataList}
                renderItem={({item}) => {
                  return (
                    <View style={[myStyles.listWrap]}>
                      <View style={[layoutStyles.flexRowCenter, myStyles.item]}>
                        <TouchableOpacity
                          style={[layoutStyles.flexRowCenter]}
                          onPress={() => {
                            navigation.navigate('activityUserPage', {
                              feedUpload: true,
                              user_seq: item?.user_seq,
                            });
                          }}>
                          <FullImg
                            style={menuStyles.profileImgArea}
                            source={{uri: item.profile_img}}
                          />
                          <Text style={buttonStyles.font15}>
                            {item?.user_name}
                            {t('common:sir')}
                          </Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  );
                }}
              />
            ) : null}
            {follow ? (
              <FlatList
                data={feedFollow?.dataList}
                renderItem={({item}) => {
                  return (
                    <View style={[myStyles.listWrap]}>
                      <View style={[layoutStyles.flexRowCenter, myStyles.item]}>
                        <TouchableOpacity
                          style={[layoutStyles.flexRowCenter]}
                          onPress={() => {
                            navigation.navigate('activityUserPage', {
                              feedUpload: true,
                              user_seq: item?.user_seq,
                            });
                          }}>
                          <FullImg
                            style={menuStyles.profileImgArea}
                            source={{uri: item.profile_img}}
                          />
                          <Text style={buttonStyles.font15}>
                            {item?.user_name}
                            {t('common:sir')}
                          </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                          style={myStyles.btnLineDel}
                          onPress={() => fnOpenModal(item.user_seq)}>
                          <FastImage
                            source={require('../../../../assets/img/icon_close.png')}
                            style={myStyles.iconLineDel}
                          />
                          <Text style={myStyles.btnDelTxt}>
                            {t('common:delete')}
                          </Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  );
                }}
              />
            ) : null}
            {/* data */}
            {/* <View style={[layoutStyles.flexRowStart, myStyles.item]}>
              <TouchableOpacity
                style={[layoutStyles.flexRowStart]}
                onPress={() => navigation.navigate('FollowDetail')}>
                <FullImg
                  style={menuStyles.profileImgArea}
                  source={require('../../../../assets/img/img_profile.png')}
                />
                <Text style={buttonStyles.font15}>김와플{t('common:sir')}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={myStyles.btnLineDel}>
                <FastImage
                  source={require('../../../../assets/img/icon_close.png')}
                  style={myStyles.iconLineDel}
                />
                <Text style={myStyles.btnDelTxt}>{t('common:delete')}</Text>
              </TouchableOpacity>
            </View> */}
            {/* No Follwers */}
            {/* <View style={[layoutStyles.centerV,layoutStyles.noContWrap]}>
              <FastImage source={require('../../assets/img/img_noplan.png')} style={layoutStyles.noplanImg} />
              <Text style={[layoutStyles.commentTxt, myStyles.commentTxt]}>
                {t('common:noFollowYou')}
                {'\n'}
                {t('common:increaseYourFollowers')}
              </Text>
              <ButtonComponent 
                beforeIcon={ require('../../assets/img/icon_feed.png')}
                beforeIconType={myStyles.iconFeed}
                style={[buttonStyles.bgBlue, myStyles.btnUpload]} 
                title={t('common:feedUpload')} textType={[buttonStyles.fontWhite]} 
              />
            </View> */}
            {/* No Followings */}
            {/* <View style={[layoutStyles.centerV,layoutStyles.noContWrap]}>
              <FastImage source={require('../../assets/img/img_noplan.png')} style={layoutStyles.noplanImg} />
              <Text style={[layoutStyles.commentTxt, myStyles.commentTxt]}>
                {t('common:noFollowingYou')}
                {'\n'}
                {t('common:increaseYourFollowers')}
              </Text>
              <ButtonComponent 
                style={[buttonStyles.bgBlue, myStyles.btnUpload]} 
                title={t('common:goToFeed')} textType={[buttonStyles.fontWhite]} 
              />
            </View> */}
          </View>
        </View>
      </ScrollView>
      {/*alert 알럿 */}
      <ModalComponent
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}>
        <Text style={textStyles.modalText}>
          {/* {t('common:deleteFollower')}
          {'\n'}({t('common:alsoDeleted')}) */}
          {t('common:deleteFollowing')}
          {'\n'}({t('common:notAbleReceive')})
        </Text>
        <View style={[buttonStyles.wrap, buttonStyles.wrapSpace]}>
          <ButtonComponent
            title={t('common:cancel')}
            style={[
              buttonStyles.lineBlue,
              buttonStyles.btnSm,
              buttonStyles.many,
            ]}
            textType={[buttonStyles.fontBlack, buttonStyles.font15]}
            onPress={() => setModalVisible(!modalVisible)}
          />
          <ButtonComponent
            title={t('common:delete')}
            style={[buttonStyles.bgBlue, buttonStyles.btnSm, buttonStyles.many]}
            textType={[buttonStyles.fontWhite, buttonStyles.font15]}
            onPress={() => {
              onFollow(userId);
            }}
          />
        </View>
      </ModalComponent>
      {/*alert 알럿 */}
      {/* <ModalComponent
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}>
        <Text style={textStyles.modalText}>
          {t('common:deleteFollowing')}
          {'\n'}({t('common:notAbleReceive')})
        </Text>
        <View style={[buttonStyles.wrap, buttonStyles.wrapSpace]}>
          <ButtonComponent
            title={t('common:cancel')}
            style={[
              buttonStyles.lineBlack,
              buttonStyles.btnSm,
              buttonStyles.many,
            ]}
            textType={[buttonStyles.fontBlack, buttonStyles.font15]}
            onPress={() => {
              setModalVisible(!modalVisible);
            }}
          />
          <ButtonComponent
            title={t('common:delete')}
            style={[buttonStyles.bgBlue, buttonStyles.btnSm, buttonStyles.many]}
            textType={[buttonStyles.fontWhite, buttonStyles.font15]}
          />
        </View>
      </ModalComponent> */}
      <ButtonTop onPress={scrollTop} />
    </SafeAreaView>
  );
};
export default MyFollow;
