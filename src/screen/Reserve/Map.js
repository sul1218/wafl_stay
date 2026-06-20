import React, {useState} from 'react';
import {View, SafeAreaView, ScrollView} from 'react-native';
import layoutStyles from '../../assets/styles/layout';
import reserveDtStyles from '../../assets/styles/reserveDetail';
import Header from '../../components/Inc/HeaderComponent'; //hearder
import {useTranslation} from 'react-i18next';
import FastImage from 'react-native-fast-image';

import HotelItem from './_Item';

const Map = () => {
  const {t} = useTranslation();
  return (
    <SafeAreaView style={layoutStyles.container}>
      <Header title={t('common:mapView')} />
      <View style={reserveDtStyles.fixedWrap}>
        <View style={reserveDtStyles.fixedCont}>
          <FastImage
            source={require('../../assets/img/img_stay1.png')}
            style={reserveDtStyles.fullImg}
          />
        </View>
        <View style={reserveDtStyles.mapHotelCont}>
          <HotelItem />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Map;
