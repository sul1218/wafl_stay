import React, {useState} from 'react';
import {View, SafeAreaView, TouchableOpacity} from 'react-native';
import {useTranslation} from 'react-i18next';
import layoutStyles from '../../assets/styles/layout';
import reserveDtStyles from '../../assets/styles/reserveDetail';
import {useNavigation} from '@react-navigation/native';
import FastImage from 'react-native-fast-image';

const Movie = ({route}) => {
  const navigation = useNavigation();
  const {t, i18n} = useTranslation();
  return (
    <SafeAreaView style={layoutStyles.container}>
      <View style={[reserveDtStyles.fixedWrap, reserveDtStyles.noHeader]}>
        <View style={reserveDtStyles.fixedCont}>
          <FastImage
            source={require('../../assets/img/img_stay1.png')}
            style={reserveDtStyles.fullImg}
          />
        </View>
        <TouchableOpacity
          onPress={() => navigation.navigate('HDetail')}
          style={reserveDtStyles.btnCloseMovie}>
          <FastImage
            source={require('../../assets/img/btn_close_movie.png')}
            style={reserveDtStyles.iconCloseMovie}
          />
        </TouchableOpacity>
        <View style={[reserveDtStyles.movieGraphWrap]}>
          <TouchableOpacity style={reserveDtStyles.btnStopMovie}>
            <FastImage
              source={require('../../assets/img/btn_stop_movie.png')}
              style={reserveDtStyles.iconStopMovie}
            />
          </TouchableOpacity>
          <View style={[reserveDtStyles.movieGraph]}>
            <View
              style={[reserveDtStyles.movieGraphSelected, {width: '20%'}]}
            />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Movie;
