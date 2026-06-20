import React, {useState} from 'react';
import {View, SafeAreaView, ScrollView,StatusBar, Platform} from 'react-native';
import layoutStyles from '../../assets/styles/layout'; //layout style
import Header from '../../components/Inc/HeaderComponent'; //header component
import ReservedHotelInfo from './_reservedHotelInfo';
import {useTranslation} from 'react-i18next';

// Refund detail
const RefundDetail = ({navigation, route}) => {
  const {t} = useTranslation();

  if(Platform.OS === 'android'){
    StatusBar.setBackgroundColor("#000");
    // StatusBar.setTranslucent(false);
    StatusBar.setBarStyle("light-content");
  }

  return (
    <SafeAreaView style={[layoutStyles.container, layoutStyles.containerBlack]}>
      <StatusBar translucent={false} backgroundColor={"#000"} barStyle={"light-content"}/>
      <View style={layoutStyles.container}>
        <Header title={t('common:refundCompletedDetail')} />
        <ScrollView>
          <View style={layoutStyles.pageBottom}>
            <ReservedHotelInfo />
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default RefundDetail;
