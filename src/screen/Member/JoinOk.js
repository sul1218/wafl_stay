import React, { useState } from 'react';
import { View, SafeAreaView, StatusBar, Platform } from 'react-native';
import { useTranslation } from 'react-i18next';
import layoutStyles from '../../assets/styles/layout';
import buttonStyles from '../../assets/styles/button';
import okStyles from '../../assets/styles/ok';
import Text from '../../components/Inc/TextComponent';
import ButtonComponent from '../../components/Inc/ButtonComponent';
import FastImage from 'react-native-fast-image';

const Login = ({ navigation, route }) => {
  const { t } = useTranslation();

  if(Platform.OS === 'android'){
    StatusBar.setBackgroundColor("#000");
    // StatusBar.setTranslucent(false);
    StatusBar.setBarStyle("light-content");
  }

  return (
    <SafeAreaView style={[layoutStyles.container, layoutStyles.containerBlack]}>
      <StatusBar translucent={false} backgroundColor={"#000"} barStyle={"light-content"}/>
      <View style={layoutStyles.container}>
        <View style={okStyles.container}>
          <FastImage
            source={require('../../assets/img/img_joinok.png')}
            style={okStyles.img}
          />
          <Text style={[okStyles.txtWrap, okStyles.txt]}>
            {/* <Text style={okStyles.point}>김와플</Text>
          {t('common:memberShipRegistrationComplete')} {'\n'}
          WAFLLET STAY {t('common:proceedWithTheHotelReservation')} */}
            {t('common:Congratulations')}
          </Text>
          <View
            style={[buttonStyles.wrap, buttonStyles.wrapSpace, okStyles.btnWrap]}>
            <ButtonComponent
              onPress={() => navigation.replace('Main')}
              style={[
                buttonStyles.lineBlue,
                buttonStyles.btnSm,
                buttonStyles.many,
              ]}
              title={t('common:toHome')}
              textType={[buttonStyles.fontBlue, buttonStyles.font15]}
            />
            {/* <ButtonComponent
            onPress={() => navigation.navigate('NewPw')}
            style={[buttonStyles.bgBlue, buttonStyles.btnSm, buttonStyles.many]}
            title={t('common:hotelReservation')}
            textType={[buttonStyles.fontWhite, buttonStyles.font15]}
          /> */}
            <ButtonComponent
              onPress={() => navigation.replace('Login')}
              style={[buttonStyles.bgBlue, buttonStyles.btnSm, buttonStyles.many]}
              title={t('common:doLogin')}
              textType={[buttonStyles.fontWhite, buttonStyles.font15]}
            />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};
export default Login;
