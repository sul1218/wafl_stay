import React, {useState, useEffect} from 'react';
import {View, TouchableOpacity, Image} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useSelector, useDispatch} from 'react-redux';
import layoutStyles from '../../assets/styles/layout';
import commonStyles from '../../assets/styles/common';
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

const MyHeader = route => {
  const [modalVisible, setModalVisible] = useState(false);
  const {loginUser, userDetails} = useSelector(state => state.user);

  useEffect(() => {
    loginUser?.accessToken ? dispatch(loginCreators.userInfo()) : null;
  }, [loginUser]);
  const fnOpenModal = () => {
    setModalVisible(true);
  };
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const {t} = useTranslation();
  return (
    <View>
      <Header
        title={t('common:myActivity')}
        headerStyle={myStyles.header}
        route={route?.screenNames === 'MenuScreen' ? 'MenuScreen' : 'Tab1'}
      />
      <View style={myStyles.myActivityUser}>
        <View style={myStyles.topProfile}>
          {userDetails?.profile_img ? (
            <FullImgUri
              style={menuStyles.profileImgArea}
              source={userDetails?.profile_img}
            />
          ) : (
            <FullImg
              style={menuStyles.profileImgArea}
              source={require('../../assets/img/img_profile.png')}
            />
          )}

          <View style={myStyles.profileTxt}>
            {loginUser?.accessToken ? (
              <>
                <View style={myStyles.profileNameBox}>
                  <Text
                    style={myStyles.profileName}
                    numberOfLines={1}
                    ellipsizeMode="tail">
                    {userDetails?.user_name}
                    {t('common:sir')}
                  </Text>

                  <View style={[myStyles.iconScore, myStyles.iconRed]}>
                    <Text style={myStyles.iconScoreTxt}>S</Text>
                  </View>
                  <TouchableOpacity>
                    <FastImage
                      source={require('../../assets/img/icon_edit_profile.png')}
                      style={myStyles.iconEdit}
                    />
                  </TouchableOpacity>
                </View>
                <Text
                  style={myStyles.profileEmail}
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  {userDetails?.user_email}
                </Text>
              </>
            ) : (
              <Text style={menuStyles.topTit}>
                {t('common:loginAnd')}
                {'\n'}
                {t('common:useTheService')}
              </Text>
            )}
          </View>
        </View>

        <View style={menuStyles.linkArea}>
          {loginUser?.accessToken ? (
            <>
              <TouchableOpacity
                style={[menuStyles.link]}
                onPress={() => navigation.navigate('Push')}>
                <FastImage
                  source={require('../../assets/img/menu_push.png')}
                  style={menuStyles.linkIcon}
                />
                <View style={[menuStyles.linkText, commonStyles.pushNum]}>
                  <Text style={commonStyles.pushNumTxt}>5</Text>
                </View>
              </TouchableOpacity>
              <View style={menuStyles.linkDivision}></View>
              <TouchableOpacity style={menuStyles.link}>
                <FastImage
                  source={require('../../assets/img/menu_like.png')}
                  style={menuStyles.linkIcon}
                />
                <Text style={menuStyles.linkText}>24</Text>
              </TouchableOpacity>
              <View style={menuStyles.linkDivision}></View>
              <TouchableOpacity style={menuStyles.link} onPress={fnOpenModal}>
                <FastImage
                  source={require('../../assets/img/menu_logout.png')}
                  style={menuStyles.linkIcon}
                />
                <Text style={[menuStyles.linkText, menuStyles.logout]}>
                  {t('common:logOut')}
                </Text>
              </TouchableOpacity>
            </>
          ) : (
            <View style={layoutStyles.flexDirWithRow}>
              {/* before login 로그인 전 */}
              <TouchableOpacity
                style={menuStyles.link}
                onPress={() => navigation.navigate('Login')}>
                <FastImage
                  source={require('../../assets/img/menu_login.png')}
                  style={menuStyles.bellIcon}
                />
                <Text style={menuStyles.linkText}>{t('common:login')}</Text>
              </TouchableOpacity>
              <View style={menuStyles.linkDivision}></View>
              <TouchableOpacity
                style={menuStyles.link}
                onPress={() => navigation.navigate('Join')}>
                <FastImage
                  source={require('../../assets/img/menu_join.png')}
                  style={menuStyles.linkIcon}
                />
                <Text style={menuStyles.linkText}>
                  {t('common:joinMemberShip')}
                </Text>
              </TouchableOpacity>
            </View>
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

export default MyHeader;
