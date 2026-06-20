import React from 'react';
import {
  View,
  SafeAreaView,
  TouchableOpacity,
  FlatList,
  StatusBar,
  Platform,
} from 'react-native';
import {useTranslation} from 'react-i18next';
import layoutStyles from '../../assets/styles/layout'; //layout style
import reserveDtStyles from '../../assets/styles/reserveDetail'; //reserve style
import Text from '../../components/Inc/TextComponent'; //text component
import FastImage from 'react-native-fast-image';
import EmptyComponent from '../../components/Inc/EmptyComponent';
import {useNavigation} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import moment from 'moment';
import BookingListLoader from '../../components/skeltonLoaders/bookingListLoader';
// Reservation confirm - Member
const VisitPlan = ({navigation, route}) => {
  const navigation2 = useNavigation();
  const {t} = useTranslation();

  const {bookingListLoading} = useSelector(state => state?.loadingStates);
  const {bookingLists} = useSelector(state => state.userPage);
  let visitPlans =
    // bookingLists?.dataList;

    [
      {
        resv_seq: 1147,
        order_no: '7227198087913',
        hotel_seq: 6208,
        hotel_id: 21689418,
        hotel_name: '참피온 호텔 제주',
        hotel_thumb:
          'https://i.travelapi.com/hotels/22000000/21690000/21689500/21689418/45bd2a38_b.jpg',
        room_name: '디럭스 트윈룸',
        room_num: 2,
        num_people: 5,
        num_kids: 1,
        check_in: '2023-08-02',
        check_out: '2023-08-03',
        resv_status_cd: 'RV10',
        resv_status: '예약완료',
        pay_amt: 57000,
      },
      {
        resv_seq: 779,
        order_no: '7561067203759',
        hotel_seq: 4251,
        hotel_id: 3892772,
        hotel_name: 'THE 조선호텔 수안보',
        hotel_thumb:
          'https://i.travelapi.com/hotels/4000000/3900000/3892800/3892772/fd74cef7_b.jpg',
        room_name: 'Standard Twin Room',
        room_num: 1,
        num_people: 2,
        num_kids: 1,
        check_in: '2023-07-24',
        check_out: '2023-07-25',
        resv_status_cd: 'RV10',
        resv_status: '예약완료',
        pay_amt: 98182,
      },
      {
        resv_seq: 778,
        order_no: '7767112418440',
        hotel_seq: 4251,
        hotel_id: 3892772,
        hotel_name: 'THE 조선호텔 수안보',
        hotel_thumb:
          'https://i.travelapi.com/hotels/4000000/3900000/3892800/3892772/fd74cef7_b.jpg',
        room_name: 'Standard Twin Room',
        room_num: 1,
        num_people: 2,
        num_kids: 1,
        check_in: '2023-07-24',
        check_out: '2023-07-25',
        resv_status_cd: 'RV10',
        resv_status: '예약완료',
        pay_amt: 99000,
      },
      {
        resv_seq: 777,
        order_no: '7736856092729',
        hotel_seq: 361057,
        hotel_id: 10174610,
        hotel_name: '로드웨이 인',
        hotel_thumb:
          'https://i.travelapi.com/lodging/11000000/10180000/10174700/10174610/710aa15f_b.jpg',
        room_name: 'Standard Room, 1 Queen Bed, Non Smoking',
        room_num: 1,
        num_people: 2,
        num_kids: 1,
        check_in: '2023-07-24',
        check_out: '2023-07-25',
        resv_status_cd: 'RV10',
        resv_status: '예약완료',
        pay_amt: 192102,
      },
      {
        resv_seq: 776,
        order_no: '7776927418463',
        hotel_seq: 361057,
        hotel_id: 10174610,
        hotel_name: '로드웨이 인',
        hotel_thumb:
          'https://i.travelapi.com/lodging/11000000/10180000/10174700/10174610/710aa15f_b.jpg',
        room_name: 'Standard Room, 1 Queen Bed, Non Smoking',
        room_num: 1,
        num_people: 2,
        num_kids: 1,
        check_in: '2023-07-24',
        check_out: '2023-07-25',
        resv_status_cd: 'RV10',
        resv_status: '예약완료',
        pay_amt: 192102,
      },
      {
        resv_seq: 632,
        order_no: '7021879695018',
        hotel_seq: 361574,
        hotel_id: 1047,
        hotel_name: '킴튼 얼턴 호텔 - 피셔맨스 워프, IHG 호텔',
        hotel_thumb:
          'https://i.travelapi.com/lodging/1000000/10000/1100/1047/25eeb7ac_b.jpg',
        room_name: 'Premium Room, 1 King Bed',
        room_num: 1,
        num_people: 2,
        num_kids: 1,
        check_in: '2023-07-12',
        check_out: '2023-07-13',
        resv_status_cd: 'RV10',
        resv_status: '예약완료',
        pay_amt: 524317,
      },
      {
        resv_seq: 631,
        order_no: '7962141711242',
        hotel_seq: 361092,
        hotel_id: 10266,
        hotel_name: '스테이파인애플, 언 엘리건트 호텔, 유니언 스퀘어',
        hotel_thumb:
          'https://i.travelapi.com/lodging/1000000/20000/10300/10266/ab1920bc_b.jpg',
        room_name: 'Room, 1 King Bed (Celebrity)',
        room_num: 1,
        num_people: 2,
        num_kids: 1,
        check_in: '2023-07-12',
        check_out: '2023-07-13',
        resv_status_cd: 'RV10',
        resv_status: '예약완료',
        pay_amt: 403645,
      },
      {
        resv_seq: 630,
        order_no: '7629557311234',
        hotel_seq: 361092,
        hotel_id: 10266,
        hotel_name: '스테이파인애플, 언 엘리건트 호텔, 유니언 스퀘어',
        hotel_thumb:
          'https://i.travelapi.com/lodging/1000000/20000/10300/10266/ab1920bc_b.jpg',
        room_name: 'Room, 1 King Bed (Celebrity)',
        room_num: 1,
        num_people: 2,
        num_kids: 1,
        check_in: '2023-07-12',
        check_out: '2023-07-13',
        resv_status_cd: 'RV10',
        resv_status: '예약완료',
        pay_amt: 403645,
      },
      {
        resv_seq: 604,
        order_no: '7937627908577',
        hotel_seq: 361057,
        hotel_id: 10174610,
        hotel_name: '로드웨이 인',
        hotel_thumb:
          'https://i.travelapi.com/lodging/11000000/10180000/10174700/10174610/710aa15f_b.jpg',
        room_name: 'Standard Room, 1 Queen Bed, Non Smoking',
        room_num: 1,
        num_people: 2,
        num_kids: 1,
        check_in: '2023-07-11',
        check_out: '2023-07-12',
        resv_status_cd: 'RV10',
        resv_status: '예약완료',
        pay_amt: 197903,
      },
      {
        resv_seq: 497,
        order_no: '7635597406209',
        hotel_seq: 8118,
        hotel_id: 9532244,
        hotel_name: '신설동 레지던스',
        hotel_thumb:
          'https://i.travelapi.com/hotels/10000000/9540000/9532300/9532244/134359c2_b.jpg',
        room_name: '스탠다드 트리플룸',
        room_num: 1,
        num_people: 2,
        num_kids: 1,
        check_in: '2023-07-9',
        check_out: '2023-07-10',
        resv_status_cd: 'RV10',
        resv_status: '예약완료',
        pay_amt: 48601,
      },
      {
        resv_seq: 496,
        order_no: '7639176436186',
        hotel_seq: 4531,
        hotel_id: 12941480,
        hotel_name: '베니키아 호텔 해운대',
        hotel_thumb:
          'https://i.travelapi.com/hotels/13000000/12950000/12941500/12941480/117501a6_b.jpg',
        room_name: '디럭스 트윈룸',
        room_num: 1,
        num_people: 2,
        num_kids: 1,
        check_in: '2023-07-05',
        check_out: '2023-07-11',
        resv_status_cd: 'RV10',
        resv_status: '예약완료',
        pay_amt: 834000,
      },
    ];

  const formatDate = dateString => {
    const formattedDate = moment(dateString).format('MMMM D (dddd)');
    return formattedDate;
  };

  const renderItem = ({item}) => {
    return (
      <TouchableOpacity
        onPress={() => {
          navigation2.navigate('VisitEndDetail', {
            resv_seq: item?.resv_seq,
            order_seq: item?.order_seq,
            expd_sche_id: item?.expd_sche_id,
            order_no: item?.order_no,
            resv_stat_cd: item?.resv_stat_cd,
            hotel_expd_id: item?.hotel_expd_id,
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
                  source={require('../../assets/img/ico_rsv_c.png')}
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
                  source={require('../../assets/img/ico_rsv_r.png')}
                  style={reserveDtStyles.reserveIconImg}
                />
                <Text style={[reserveDtStyles.reserveInfoItem]}>
                  <Text style={reserveDtStyles.reserveInfoTit}>
                    {item.room_num}
                    {t('common:guestRoom')}
                  </Text>{' '}
                  1{t('common:roomCount')}
                </Text>
              </View>
              <View style={reserveDtStyles.reserveInfoItem}>
                <FastImage
                  source={require('../../assets/img/ico_rsv_p.png')}
                  style={reserveDtStyles.reserveIconImg}
                />
                <Text style={[reserveDtStyles.reserveInfoItem]}>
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
      </View>
    </SafeAreaView>
  );
};
export default VisitPlan;
