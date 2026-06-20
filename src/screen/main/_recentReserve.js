import React from 'react';
import {View, Text, TouchableOpacity, Dimensions} from 'react-native';
import mainStyles from '../../assets/styles/main';
import {useTranslation} from 'react-i18next';
import FastImage from 'react-native-fast-image';
import {useNavigation} from '@react-navigation/native';
import layoutStyles from '../../assets/styles/layout';
import {NumbersWithCommas} from '../../utils/functions';

export default function RecentReserve({item, style}) {
  const navigation = useNavigation();
  const {t} = useTranslation();
  const screenWidth = Math.round(Dimensions.get('window').width);

  return (
    <View style={[{width: screenWidth}, layoutStyles.centerPadding]}>
      <View style={mainStyles.recentRsvItem}>
        <FastImage
          source={{uri: item?.hotel_thumb}}
          style={[mainStyles.thumbRecentRsv, {borderRadius: 10}]}
        />
        <View style={mainStyles.infoRecentRsv}>
          <Text
            style={mainStyles.recentRsvName}
            numberOfLines={1}
            ellipsizeMode="tail">
            {item.hotel_name}
          </Text>
          <Text style={mainStyles.recentRsvDetail}>
            {t('common:reserveDate')} : {item?.check_in} ~ {item?.check_out}
          </Text>
          <Text style={mainStyles.recentRsvDetail}>
            {t('common:guestRoom')} {item?.room_num}, {t('common:adult')}{' '}
            {item?.num_people}, {t('common:kids')} {item?.num_kids}
          </Text>
          <Text style={mainStyles.recentRsvPrice}>
            {NumbersWithCommas(item?.pay_amt)}
            <Text style={mainStyles.won}> {t('common:currency')}</Text>
          </Text>
        </View>
        <TouchableOpacity
          style={mainStyles.icoDetail}
          onPress={() =>
            navigation.navigate('VisitPlanDetail', {resv_seq: item?.resv_seq})
          }>
          <Text style={mainStyles.icoDetailTxt}>{t('common:detail')}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
