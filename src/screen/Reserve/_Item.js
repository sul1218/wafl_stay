import React from 'react';
import {View} from 'react-native';
import reserveDtStyles from '../../assets/styles/reserveDetail';
import Text from '../../components/Inc/TextComponent'; //font
import ButtonComponent from '../../components/Inc/ButtonComponent';
import {useTranslation} from 'react-i18next';
import FastImage from 'react-native-fast-image';
import {useNavigation, CommonActions} from '@react-navigation/native';

export default function HotelItem(props) {
  const {t, i18n} = useTranslation();
  const navigation = useNavigation();
  let item = props?.item;

  return (
    <View style={[reserveDtStyles.mapHotelItem, props.style]}>
      <FastImage
        source={{uri: item?.hotel_thumb}}
        style={reserveDtStyles.thumbMapHotel}
      />
      <View style={reserveDtStyles.infoMapHotel}>
        <Text
          style={reserveDtStyles.mapHotelName}
          numberOfLines={1}
          ellipsizeMode="tail">
          {item?.hotel_name}
        </Text>

        <View style={reserveDtStyles.likeBox}>
          <FastImage
            source={require('../../assets/img/icon_thumb_blue.png')}
            style={reserveDtStyles.iconThumbBlue}
          />
          <Text style={reserveDtStyles.likeTxt}>{item?.hotel_asse}</Text>
        </View>
      </View>
      <ButtonComponent
        style={reserveDtStyles.icoDetail}
        textType={reserveDtStyles.icoDetailTxt}
        title={t('common:viewHotelDetails')}
        onPress={() => {
          props?.screen === 'Main'
            ? navigation.navigate('HDetail', {
                hotel_id: item?.hotel_id,
                routeFlag: true,
                screen: props?.screen,
              })
            : props?.screen === 'Feed'
            ? navigation.navigate('HDetailFeed', {
                hotel_id: item?.hotel_id,
                routeFlag: true,
                screen: props?.screen,
              })
            : props?.screen === 'MyActivity'
            ? navigation.navigate('HDetailActivity', {
                hotel_id: item?.hotel_id,
                routeFlag: true,
                screen: props?.screen,
              })
            : null;
          props?.modalClose();
          props?.setIsPlay(true);
        }}
      />
    </View>
  );
}
