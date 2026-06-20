import React, { useState } from 'react';
import { View, SafeAreaView, StatusBar, Platform } from 'react-native';
import { useTranslation } from 'react-i18next';
import layoutStyles from '../../assets/styles/layout';
import buttonStyles from '../../assets/styles/button';
import okStyles from '../../assets/styles/ok';
import Text from '../../components/Inc/TextComponent';
import ButtonComponent from '../../components/Inc/ButtonComponent';
import FastImage from 'react-native-fast-image';
import { NumbersWithCommas } from '../../utils/functions';

const PayFail = ({ navigation, route }) => {
  const { t, i18n } = useTranslation();
  const info = route?.params?.info;

  //pay_method, name, amount

  if (Platform.OS === 'android') {
    StatusBar.setBackgroundColor('#000');
    // StatusBar.setTranslucent(false);
    StatusBar.setBarStyle('light-content');
  }

  return (
    <SafeAreaView style={layoutStyles.container}>
      <StatusBar
        translucent={false}
        backgroundColor={'#000'}
        barStyle={'light-content'}
      />
      <View style={layoutStyles.container}>
        <View style={okStyles.container}>
          <FastImage
            source={require('../../assets/img/img_noplan.png')}
            style={okStyles.img}
          />
          <View style={okStyles.txtWrap}>
            {/*community>specil price notice */}
            <Text style={[okStyles.txt, okStyles.point]}>
              {t('common:overseasPricePayFailTit')}
            </Text>
            <Text style={okStyles.txt}>{t('common:specilPricePayOkTxt')}</Text>


            
          </View>
          <View
            style={[
              buttonStyles.wrap,
              buttonStyles.wrapSpace,
              okStyles.btnWrap,
            ]}>
            <ButtonComponent
              onPress={() => navigation.navigate('Main')}
              style={[
                buttonStyles.lineBlue,
                buttonStyles.btnSm,
                buttonStyles.many,
              ]}
              title={t('common:toHome')}
              textType={[buttonStyles.fontBlue, buttonStyles.font15]}
            />
            <ButtonComponent
              onPress={() => navigation.navigate('PayList')}
              style={[
                buttonStyles.bgBlue,
                buttonStyles.btnSm,
                buttonStyles.many,
              ]}
              title={t('common:productPaymentDetails')}
              textType={[buttonStyles.fontWhite, buttonStyles.font15]}
            />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};
export default PayFail;
