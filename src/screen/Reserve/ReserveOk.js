import React, {useState} from 'react';
import {View, SafeAreaView, StatusBar, Platform} from 'react-native';
import {useTranslation} from 'react-i18next';
import layoutStyles from '../../assets/styles/layout';
import buttonStyles from '../../assets/styles/button';
import okStyles from '../../assets/styles/ok';
import Text from '../../components/Inc/TextComponent';
import ButtonComponent from '../../components/Inc/ButtonComponent';
import FastImage from 'react-native-fast-image';
import {useSelector} from 'react-redux';

const ReserveOk = ({navigation}) => {
  const {t} = useTranslation();
  const {bookingSuccess} = useSelector(state => state?.hotelDetail);
  const {loginUser} = useSelector(state => state.user);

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
        <View style={okStyles.container}>
          <FastImage
            source={require('../../assets/img/img_reserve_ok.png')}
            style={okStyles.img}
          />
          <View style={okStyles.txtWrap}>
            <Text style={[okStyles.txt, okStyles.point]}>
              {t('common:noticeReservationComplete')}
            </Text>
            <Text style={okStyles.txt}>{t('common:checkReservationList')}</Text>
          </View>
          <View
            style={[
              buttonStyles.wrap,
              buttonStyles.wrapSpace,
              okStyles.btnWrap,
            ]}>
            <ButtonComponent
              onPress={() => navigation.navigate('Tab1', {screen: 'Main'})}
              style={[
                buttonStyles.lineBlue,
                buttonStyles.btnSm,
                buttonStyles.many,
              ]}
              title={t('common:toHome')}
              textType={[buttonStyles.fontBlue, buttonStyles.font15]}
            />
            <ButtonComponent
              onPress={() =>
                loginUser?.accessToken
                  ? navigation.navigate('Tab3', {screen: 'ReservationTab'})
                  : navigation.navigate('VisitPlanDetail', bookingSuccess)
              }
              style={[
                buttonStyles.bgBlue,
                buttonStyles.btnSm,
                buttonStyles.many,
              ]}
              title={t('common:reservationDetail')}
              textType={[buttonStyles.fontWhite, buttonStyles.font15]}
            />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};
export default ReserveOk;
