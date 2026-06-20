import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {useTranslation} from 'react-i18next';
import mainStyles from '../../assets/styles/main';
import FastImage from 'react-native-fast-image';

export default function RecommendList({item, style}) {
  const {t, i18n} = useTranslation();
  return (
    <>
      <View style={mainStyles.recommendItem}>
        <FastImage
          source={require('../../assets/img/img_rec01.png')}
          style={mainStyles.recommendThumb}
        />
        <FastImage
          source={require('../../assets/img/bg_gradient.png')}
          style={mainStyles.recGradient}
        />
        <View style={mainStyles.recommendInfo}>
          <View style={mainStyles.recommenTit}>
            <Text style={mainStyles.place}>일본/오사카</Text>
            <Text
              numberOfLines={1}
              ellipsizeMode="tail"
              style={mainStyles.recommenTitTxt}>
              일본은 지금 연분홍빛 벚꽃의 향연일본은 지금 연분홍빛 벚꽃의 향연
            </Text>
          </View>
          <TouchableOpacity>
            <FastImage
              source={require('../../assets/img/icon_arrow_blue.png')}
              style={mainStyles.iconArrowBlue}
            />
          </TouchableOpacity>
        </View>
      </View>
      <View style={mainStyles.recommendItem}>
        <FastImage
          source={require('../../assets/img/img_rec01.png')}
          style={mainStyles.recommendThumb}
        />
        <FastImage
          source={require('../../assets/img/bg_gradient.png')}
          style={mainStyles.recGradient}
        />
        <View style={mainStyles.recommendInfo}>
          <View style={mainStyles.recommenTit}>
            <Text style={mainStyles.place}>일본/오사카</Text>
            <Text
              numberOfLines={1}
              ellipsizeMode="tail"
              style={mainStyles.recommenTitTxt}>
              일본은 지금 연분홍빛 벚꽃의 향연일본은 지금 연분홍빛 벚꽃의 향연
            </Text>
          </View>
          <TouchableOpacity>
            <FastImage
              source={require('../../assets/img/icon_arrow_blue.png')}
              style={mainStyles.iconArrowBlue}
            />
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
}
