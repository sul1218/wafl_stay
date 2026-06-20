import React, {useState, useEffect} from 'react';
import {
  View,
  SafeAreaView,
  Image,
  TouchableOpacity,
  FlatList,
  StatusBar,
  Platform,
} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useSelector, useDispatch} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import {resetAllPersistedStates} from '../../utils/resetPersistedStates';
import layoutStyles from '../../assets/styles/layout'; //css
import menuStyles from '../../assets/styles/menu'; //css
import buttonStyles from '../../assets/styles/button';
import textStyles from '../../assets/styles/text';
import Text from '../../components/Inc/TextComponent'; //font
import FullImg, {FastImages} from '../../components/Inc/fullImgComponent'; //profile img
import ModalComponent from '../../components/Inc/Modal'; //modal component
import ButtonComponent from '../../components/Inc/ButtonComponent'; //Button component
import commonStyles from '../../assets/styles/common';
import WaffleStayNews from './menu/components/waffleStayNews';
import MyActivities from './menu/components/myActivities';
import WaffleCategory from './menu/components/waffleCategory';
import {BASE_URL} from '../../config';
import axios from 'axios';
import FastImage from 'react-native-fast-image';
import {loginCreators} from '../Member/Login/redux/login.action';

export default function MainPage() {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const {loginUser, userDetails} = useSelector(state => state.user);
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    loginUser?.accessToken ? dispatch(loginCreators.userInfo()) : null;
  }, [loginUser]);

  const fnOpenModal = () => {
    setModalVisible(true);
  };
  const {t} = useTranslation();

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
      <View style={layoutStyles.container}>
        {/*Top 상단*/}
        <View style={menuStyles.top}>
          <View
            style={[
              layoutStyles.menuHeaderPadding,
              layoutStyles.menuHeaderDimension,
            ]}>
            <View style={menuStyles.profile}>
              {userDetails?.profile_img ? (
                <FullImg
                  style={menuStyles.profileImgArea}
                  source={{uri: userDetails?.profile_img}}
                />
              ) : (
                <FullImg
                  style={menuStyles.profileImgArea}
                  source={require('../../assets/img/img_profile.png')}
                />
              )}
              {loginUser?.accessToken ? (
                <View>
                  <Text style={menuStyles.profileName}>
                    {userDetails?.user_name}
                    {t('common:sir')}
                  </Text>
                  <Text style={menuStyles.profileEail}>
                    {userDetails?.user_email}
                  </Text>
                </View>
              ) : (
                <Text style={menuStyles.topTit}>
                  {t('common:loginAnd')}
                  {'\n'}
                  {t('common:useTheService')}
                </Text>
              )}
            </View>

            <TouchableOpacity
              onPress={navigation.goBack}
              style={[
                {
                  alignItems: 'flex-end',
                },
              ]}>
              <FastImage
                source={require('../../assets/img/btn_close.png')}
                style={menuStyles.btnCloseIcon}
              />
            </TouchableOpacity>
          </View>

          <View style={menuStyles.linkArea}>
            {/*after login 로그인 후*/}
            {loginUser?.accessToken ? (
              <>
                <TouchableOpacity
                  style={menuStyles.link}
                  onPress={() => navigation.navigate('Push')}>
                  <FastImage
                    source={require('../../assets/img/menu_push.png')}
                    style={menuStyles.bellIcon}
                  />
                  <View style={[menuStyles.linkText, commonStyles.pushNum]}>
                    <Text style={commonStyles.pushNumTxt}>0</Text>
                  </View>
                </TouchableOpacity>
                <View style={menuStyles.linkDivision}></View>
                <TouchableOpacity style={menuStyles.link}>
                  <FastImage
                    source={require('../../assets/img/menu_like.png')}
                    style={menuStyles.linkIcon}
                  />
                  <Text style={menuStyles.linkText}>0</Text>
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
                  onPress={() =>
                    navigation.navigate('Login', {nav: 'MenuScreen'})
                  }>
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

        <FlatList
          data={[]}
          // ListHeaderComponent={<WaffleCategory />}
          ListFooterComponent={
            <View style={menuStyles.menu}>
              <WaffleStayNews />
              <MyActivities />
            </View>
          }
        />
      </View>
      {/*alert 알럿 */}
      <ModalComponent
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}>
        <Text style={textStyles.modalText}>{t('common:logoutTxt')}</Text>
        <View style={[buttonStyles.checkInCheckOut, buttonStyles.wrapSpace]}>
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
            onPress={() => {
              resetAllPersistedStates(dispatch, navigation),
                setModalVisible(!modalVisible);
            }}
            style={[buttonStyles.bgBlue, buttonStyles.btnSm, buttonStyles.many]}
            textType={[buttonStyles.fontWhite, buttonStyles.font15]}
          />
        </View>
      </ModalComponent>
    </SafeAreaView>
  );
}
