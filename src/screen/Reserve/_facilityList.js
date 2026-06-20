import React from 'react';
import {View} from 'react-native';
import reserveStyles from '../../assets/styles/reserve';
import FastImage from 'react-native-fast-image';

export default function FacilityList(props) {
  return (
    <View style={reserveStyles.facilityItem}>
      <View style={reserveStyles.facilityImgWrap}>
        <FastImage
          source={require('../../assets/img/img_hotel.png')}
          style={[reserveStyles.facilityThumb, {height: props.height}]}
        />
      </View>
    </View>
  );
}
