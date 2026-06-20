import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {useTranslation} from 'react-i18next';
import FullImg from '../../../../components/Inc/fullImgComponent'; //thumnail
import layoutStyles from '../../../../assets/styles/layout';
import reserveStyles from '../../../../assets/styles/reserve';
import {useNavigation} from '@react-navigation/native';
import FastImage from 'react-native-fast-image';
import {NumbersWithCommas} from '../../../../utils/functions';
import {useDispatch, useSelector} from 'react-redux';

const RenderHotelList = ({item, route, index}) => {
  const navigation = useNavigation();
  const {t} = useTranslation();
  const image = {uri: item?.hotel_thumb};
  const dispatch = useDispatch();
  const isEven = number => {
    return number % 2 === 0;
  };
  return (
    
    <TouchableOpacity
      style={[layoutStyles.centerPadding,reserveStyles.wishListWrap]}
      onPress={() =>
        route === 'MyActivity'
          ? navigation.navigate('HDetailActivity', {
              hotel_id: item?.hotel_id,
              screen: route,
              routeFlag: true,
            })
          : navigation.navigate('HDetail', {
              hotel_id: item?.hotel_id,
              screen: route,
              routeFlag: true,
            })
      }>
      <View style={reserveStyles.wishThumb}>
        <View style={reserveStyles.tagView}>
          {item?.hotel_tag?.map(tag => {
            return <Text style={reserveStyles.tag}>#{tag}</Text>;
          })}
        </View>

        <TouchableOpacity
          onPress={() =>
            route === 'MyActivity'
              ? navigation.navigate('HDetailActivity', {
                  hotel_id: item?.hotel_id,
                  screen: route,
                  routeFlag: true,
                })
              : navigation.navigate('HDetail', {
                  hotel_id: item?.hotel_id,
                  screen: route,
                  routeFlag: true,
                })
          }>
          <FullImg source={image} style={reserveStyles.wishThumbImg} />
        </TouchableOpacity>
      </View>
      <View style={[reserveStyles.infoItem]}>
        <View style={reserveStyles.infoTxt}>
          <View style={reserveStyles.hotelTitBox}>
            <View style={reserveStyles.grade}>
              <FastImage
                source={require('../../../../assets/img/icon_star.png')}
                style={reserveStyles.gradeIcon}
              />
              <Text style={reserveStyles.gradeNum}>{item?.hotel_star}</Text>
            </View>
            <Text style={reserveStyles.tit}>{item?.hotel_name}</Text>
          </View>
          <Text style={reserveStyles.address}>{item?.hotel_addr}</Text>
          <View style={reserveStyles.review}>
            <Text
              style={[reserveStyles.reviewText, reserveStyles.reviewTextBold]}>
              {item?.hotel_asse}
            </Text>
            <Text style={[reserveStyles.reviewText, reserveStyles.reviewTotal]}>
              /5.0-
            </Text>
            <Text
              style={[reserveStyles.reviewText, reserveStyles.reviewTextBold]}>
              {item?.hotel_asse_text}
            </Text>
            <Text style={[reserveStyles.reviewText, reserveStyles.reviewCount]}>
              ({item?.hotel_review_cnt}
              {t('common:review')})
            </Text>
          </View>
        </View>
        {route === 'LikeList' ? (
          <></>
        ) : (
          <View style={reserveStyles.infoPrice}>
            <Text style={reserveStyles.priceTotal}>
              ({t('common:totalCharge')} :{' '}
              {NumbersWithCommas(item?.hotel_tot_amt)} {t('common:kRWPrice')}
              ~)
            </Text>
            <Text style={reserveStyles.price}>
              {NumbersWithCommas(item?.hotel_day_amt)} {t('common:kRWPrice')}
            </Text>
            <Text style={reserveStyles.priceStandard}>
              {t('common:perRoomNight')}
            </Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

export default RenderHotelList;
