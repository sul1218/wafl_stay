import React, {useState} from 'react';
import {View, SafeAreaView, StatusBar, Platform} from 'react-native';
import {useTranslation} from 'react-i18next';
import layoutStyles from '../../assets/styles/layout';
import buttonStyles from '../../assets/styles/button';
import okStyles from '../../assets/styles/ok';
import Text from '../../components/Inc/TextComponent';
import ButtonComponent from '../../components/Inc/ButtonComponent';
import FastImage from 'react-native-fast-image';
import {NumbersWithCommas} from '../../utils/functions';

const PayOk = ({navigation, route}) => {
  const {t, i18n} = useTranslation();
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
            source={require('../../assets/img/img_reserve_ok.png')}
            style={okStyles.img}
          />
          <View style={okStyles.txtWrap}>
            


            {info.pay_method === 1 ?
              <>
                {/*golf notice */}
                <Text style={[okStyles.txt, okStyles.point]}>
                  {t('common:overseasPricePayOkTit')}
                </Text>
                {/*Bank transfer Notice*/}
                <Text style={okStyles.txt}>{t('common:paymentBankNotice')}</Text>
              </>
              : 
              <>
              {/*community>specil price notice */}
            <Text style={[okStyles.txt, okStyles.point]}>
              {t('common:overseasPricePayOkTit')}
            </Text>
            <Text style={okStyles.txt}>{t('common:specilPricePayOkTxt')}</Text>
              </>
              }
            {/*무통장입금 정보 Bank transfer information*/}
            <View style={okStyles.infoBox}>
              {info.pay_method === 1 ?
                <View style={okStyles.infoWrap}>
                  <Text style={okStyles.infoLabel}>
                    {t('common:depositAccount')}
                  </Text>
                  <Text style={okStyles.infoTxt}>
                    {info?.depositeAccount?.label
                      ? info?.depositeAccount?.label
                      : '국민은행 252-58-41575 예금주: (김와플)'}
                  </Text>
                </View>
              :
                null
              }

              <View style={okStyles.infoWrap}>
                <Text style={okStyles.infoLabel}>
                  {t('common:depositorName')}
                </Text>
                <Text style={okStyles.infoTxt}>{info?.name}</Text>
              </View>
              <View style={okStyles.infoWrap}>
                <Text style={okStyles.infoLabel}>
                  {t('common:totalPayPrice')}
                </Text>
                <Text style={okStyles.infoTxt}>
                  {NumbersWithCommas(info?.amount)} {t('common:currency')}
                </Text>
              </View>
            </View>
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
export default PayOk;
