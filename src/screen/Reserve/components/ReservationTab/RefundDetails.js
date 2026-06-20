import React from 'react';
import {View, SafeAreaView, TouchableOpacity, FlatList} from 'react-native';
import {useTranslation} from 'react-i18next';
import layoutStyles from '../../../../assets/styles/layout'; //layout style
import reserveDtStyles from '../../../../assets/styles/reserveDetail'; //reserve style
import Text from '../../../../components/Inc/TextComponent'; //text component
import FastImage from 'react-native-fast-image';
import {useNavigation} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import moment from 'moment';
import BookingListLoader from '../../../../components/skeltonLoaders/bookingListLoader';
import EmptyComponent from '../../../../components/Inc/EmptyComponent';
// Reservation confirm - Member
export const RefundDetails = ({navigation, route}) => {
  const navigation2 = useNavigation();
  const {t} = useTranslation();
  const {bookingListLoading} = useSelector(state => state?.loadingStates);
  const {bookingLists} = useSelector(state => state.userPage);
  let visitPlans = bookingLists?.dataList;

  const formatDate = dateString => {
    const formattedDate = moment(dateString).format('MMMM D (dddd)');
    return formattedDate;
  };

  const renderItem = ({item}) => {
    return (
      <TouchableOpacity
        onPress={() => {
          navigation2.navigate('VisitPlanDetail', {
            resv_seq: item?.resv_seq,
            order_seq: item?.order_seq,
            expd_sche_id: item?.expd_sche_id,
            order_no: item?.order_no,
            resv_stat_cd: item?.resv_stat_cd,
          });
        }}>
        <View style={reserveDtStyles.infoList}>
          <View style={[layoutStyles.flexRowStart2, reserveDtStyles.infoBox]}>
            <Text style={reserveDtStyles.reserveName}>{item?.hotel_name}</Text>
            <View style={layoutStyles.icoBlack}>
              <Text style={layoutStyles.icoBlackTxt}>
                {item.resv_status_cd === 'RV10'
                  ? `${t('common:reservationComplete')}`
                  : item.resv_status_cd === 'RV90'
                  ? `${t('common:refundCompleted')}`
                  : `${t('common:visitComplete')}`}
              </Text>
            </View>
          </View>
          <View style={reserveDtStyles.reserveItemWrap}>
            <Text style={reserveDtStyles.roomInfoTxt}>{item?.room_name}</Text>
            <View style={reserveDtStyles.reserveInfo}>
              <View style={reserveDtStyles.reserveInfoItem}>
                <FastImage
                  source={require('../../../../assets/img/ico_rsv_c.png')}
                  style={reserveDtStyles.reserveIconImg}
                />
                <Text style={[reserveDtStyles.reserveInfoItem]}>
                  {formatDate(item?.check_in)}
                  {' - '}
                  {formatDate(item?.check_out)}
                  {/* 3월 1일 (토) - 3월 2일 (일) */}
                </Text>
              </View>
              <View style={reserveDtStyles.reserveInfoItem}>
                <FastImage
                  source={require('../../../../assets/img/ico_rsv_r.png')}
                  style={reserveDtStyles.reserveIconImg}
                />
                <Text
                  style={[
                    reserveDtStyles.txt13,
                    reserveDtStyles.reserveInfoItem,
                  ]}>
                  <Text style={reserveDtStyles.reserveInfoTit}>
                    {item.room_num}
                    {t('common:guestRoom')}
                  </Text>{' '}
                  1{t('common:roomCount')}
                </Text>
              </View>
              <View style={reserveDtStyles.reserveInfoItem}>
                <FastImage
                  source={require('../../../../assets/img/ico_rsv_p.png')}
                  style={reserveDtStyles.reserveIconImg}
                />
                <Text
                  style={[
                    reserveDtStyles.txt13,
                    reserveDtStyles.reserveInfoItem,
                  ]}>
                  <Text style={reserveDtStyles.reserveInfoTit}>
                    {t('common:totalNumberPeople')}
                  </Text>{' '}
                  {item?.num_people}
                  {t('common:people')}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={layoutStyles.container}>
      <FlatList
        data={bookingListLoading ? null : visitPlans}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          bookingListLoading ? (
            <BookingListLoader />
          ) : visitPlans?.length === 0 ? (
            <EmptyComponent>{t('common:noHistory')}</EmptyComponent>
          ) : null
        }
      />
    </SafeAreaView>
  );
};
