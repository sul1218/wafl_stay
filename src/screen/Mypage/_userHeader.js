import React, {useState, useEffect} from 'react';
import {View, TouchableOpacity, Image, StyleSheet} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useSelector, useDispatch} from 'react-redux';
import menuStyles from '../../assets/styles/menu';
import buttonStyles from '../../assets/styles/button';
import textStyles from '../../assets/styles/text';
import myStyles from '../../assets/styles/mypage';
import Header from '../../components/Inc/HeaderComponent';
import Text from '../../components/Inc/TextComponent';
import FullImg from '../../components/Inc/fullImgComponent';
import FullImgUri from '../../components/Inc/fullImgURIComponent'; //profile img
import ModalComponent from '../../components/Inc/Modal'; //Modal
import ButtonComponent from '../../components/Inc/ButtonComponent';
import {resetAllPersistedStates} from '../../utils/resetPersistedStates';
import {useNavigation} from '@react-navigation/native';
import {loginCreators} from '../Member/Login/redux/login.action';
import FastImage from 'react-native-fast-image';
import {feedCreators} from '../Feed/redux/feed.action';
import {Var} from '../../assets/styles/var';
import ProfileTitleLoader from '../../components/skeltonLoaders/profileTitleLoader';

const UserHeader = props => {
  const [modalVisible, setModalVisible] = useState(false);
  const {loginUser, userDetails} = useSelector(state => state.user);
  const {t, i18n} = useTranslation();
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const selectedLanguageCode = i18n.language;
  useEffect(() => {
    loginUser?.accessToken ? dispatch(loginCreators.userInfo()) : null;
  }, [loginUser]);
  const fnOpenModal = () => {
    setModalVisible(true);
  };
  const {myFeedsListLoading} = useSelector(state => state.loadingStates);

  const {feedYourList} = useSelector(state => state.feedStates);

  return (
    <View>
      <View style={[styles.headerWrap, myStyles.header]}>
        <TouchableOpacity
          style={styles.btnBack}
          onPress={() => navigation.goBack()}>
          <FastImage
            source={require('../../assets/img/btn_back.png')}
            style={styles.btnBackIcon}
          />
        </TouchableOpacity>
        <Text style={styles.title}>{t('common:wafflePage')}</Text>
      </View>
      {/* Header */}
      <View style={myStyles.myActivityUser}>
        <View style={myStyles.topProfile}>
          {!myFeedsListLoading && feedYourList?.user_info?.profile_img ? (
            <FullImgUri
              style={menuStyles.profileImgArea}
              source={feedYourList?.user_info?.profile_img}
            />
          ) : (
            <FullImg
              style={menuStyles.profileImgArea}
              source={require('../../assets/img/img_profile.png')}
            />
          )}

          <View style={myStyles.profileTxt}>
            {!myFeedsListLoading ? (
              <>
                <View style={myStyles.profileNameBox}>
                  <Text
                    style={myStyles.profileName}
                    numberOfLines={1}
                    ellipsizeMode="tail">
                    {feedYourList?.user_info?.nick_name}
                    {t('common:sir')}
                  </Text>
                  {props?.user_seq === userDetails?.user_seq ? (
                    <>
                      <View style={[myStyles.iconScore, myStyles.iconRed]}>
                        <Text style={myStyles.iconScoreTxt}>S</Text>
                      </View>
                      <TouchableOpacity>
                        <FastImage
                          source={require('../../assets/img/icon_edit_profile.png')}
                          style={myStyles.iconEdit}
                        />
                      </TouchableOpacity>
                    </>
                  ) : null}
                </View>
                <Text
                  style={myStyles.profileEmail}
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  {feedYourList?.user_info?.email}
                </Text>
              </>
            ) : (
              <ProfileTitleLoader />
            )}
          </View>
          {props?.user_seq === userDetails?.user_seq ? (
            <TouchableOpacity style={menuStyles.link} onPress={fnOpenModal}>
              <FastImage
                source={require('../../assets/img/menu_logout.png')}
                style={[menuStyles.linkIcon, myStyles.IconLogout]}
              />
            </TouchableOpacity>
          ) : (
            <></>
          )}
        </View>
      </View>

      {/*alert 알럿 */}
      <ModalComponent
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}>
        <Text style={textStyles.modalText}>{t('common:logoutTxt')}</Text>
        <View style={[buttonStyles.roomButton, buttonStyles.wrapSpace]}>
          <ButtonComponent
            title={t('common:cancel')}
            style={[
              buttonStyles.bgWhite,
              buttonStyles.btnSm,
              buttonStyles.many,
            ]}
            textType={[buttonStyles.fontBlack, buttonStyles.font15]}
            onPress={() => setModalVisible(!modalVisible)}
          />
          <ButtonComponent
            title={t('common:logOut')}
            onPress={() => resetAllPersistedStates(dispatch, navigation)}
            style={[buttonStyles.bgBlue, buttonStyles.btnSm, buttonStyles.many]}
            textType={[buttonStyles.fontWhite, buttonStyles.font15]}
          />
        </View>
      </ModalComponent>
    </View>
  );
};

export default UserHeader;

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
});
