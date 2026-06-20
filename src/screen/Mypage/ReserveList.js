import React, {useEffect, useState} from 'react';
import {
  View,
  SafeAreaView,
  TouchableOpacity,
  FlatList,
  Button,
} from 'react-native';
import {useTranslation} from 'react-i18next';
import layoutStyles from '../../assets/styles/layout';
import formStyles from '../../assets/styles/form';
import textStyles from '../../assets/styles/text';
import buttonStyles from '../../assets/styles/button';

import reserveDtStyles from '../../assets/styles/reserveDetail';
import myStyles from '../../assets/styles/mypage';

import Text from '../../components/Inc/TextComponent';
import ButtonComponent from '../../components/Inc/ButtonComponent';
import {useDispatch, useSelector} from 'react-redux';
import {myPageCreators} from './redux/myPage.action';
import {months} from './utils';
import moment from 'moment';
import BookingListLoader from '../../components/skeltonLoaders/bookingListLoader';
import FastImage from 'react-native-fast-image';
import {useNavigation} from '@react-navigation/native';
import CalendarPicker from 'react-native-calendar-picker';
import ModalComponent from '../../components/Inc/Modal'; //modal component
import EmptyComponent from '../../components/Inc/EmptyComponent';

const ReserveList = ({
  setSelectedStartDate,
  selectedStartDate,
  setSelectedEndDate,
  selectedEndDate,
  getMyList,
}) => {
  const navigation2 = useNavigation();
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const [selectedTab, setSelectedTab] = useState(
    t('common:historyOfVisitCompletion'),
  );

  const [calendar1, setCalendar1] = useState(false);
  const [calendar2, setCalendar2] = useState(false);

  const [selectedMonth, setSelectedMonth] = useState(t('common:all'));
  const {bookingLists} = useSelector(state => state.userPage);
  const {bookingListLoading} = useSelector(state => state?.loadingStates);

  var now = moment().format('YY-MM-DD'); // 오늘
  var addMonthOne = moment().add(1, 'months').format('YY-MM-DD'); //한달 뒤
  var addMonthTwo = moment().add(2, 'months').format('YY-MM-DD'); //두달 뒤
  var addMonthThree = moment().add(3, 'months').format('YY-MM-DD'); //한달 뒤

  let visitPlans = bookingLists?.dataList;
  let totalCnt = bookingLists?.totalCnt;
  const formatDate = dateString => {
    const formattedDate = moment(dateString).format('MMMM D (dddd)');
    return formattedDate;
  };

  const onDateChange = (date, type) => {
    setSelectedStartDate(date.format('YY-MM-DD'));
  };

  const onDateChange2 = (date, type) => {
    setSelectedEndDate(date.format('YY-MM-DD'));
  };

  const renderHeader = () => {
    return (
      <View>
        <View style={[layoutStyles.centerPadding, formStyles.inputBox]}>
          <Text style={[formStyles.comTextLabel, formStyles.comTextDateLabel]}>
            {t('common:dateIssue')}
          </Text>
          <View style={[buttonStyles.bookingListingWrap]}>
            {/* 날짜 1 */}
            <ButtonComponent
              onPress={() => setCalendar1(true)}
              style={[
                buttonStyles.btnDatePick,
                buttonStyles.btnDatePick,
                buttonStyles.flex1,
              ]}
              afterIcon={require('../../assets/img/icon_calendar.png')}
              afterIconType={buttonStyles.btnDatePickIcon}>
              <Text style={buttonStyles.txt}>{`${selectedStartDate}`}</Text>
            </ButtonComponent>

            <Text style={buttonStyles.ico}>~</Text>
            {/* 날짜 2 */}
            <ButtonComponent
              onPress={() => setCalendar2(true)}
              style={[buttonStyles.btnDatePick, buttonStyles.flex1]}
              afterIcon={require('../../assets/img/icon_calendar.png')}
              afterIconType={buttonStyles.btnDatePickIcon}>
              <Text style={buttonStyles.txt}>{`${selectedEndDate}`}</Text>
            </ButtonComponent>
            {/* 조회 */}
            <ButtonComponent
              onPress={() => {
                getMyList('RV10');
              }}
              title={t('common:serchBtn')}
              style={[buttonStyles.bgBlue, buttonStyles.btnDateCheck]}
              textType={[buttonStyles.fontWhite, buttonStyles.font15]}
            />
          </View>
          <View style={buttonStyles.dateSortWrap}>
            {months(t)?.map(item => {
              return (
                <TouchableOpacity
                  onPress={() => {
                    setSelectedMonth(item?.month);
                    if (item?.month === '1') {
                      setSelectedStartDate(now);
                      setSelectedEndDate(addMonthOne);
                    } else if (item?.month === '2') {
                      setSelectedStartDate(now);
                      setSelectedEndDate(addMonthTwo);
                    } else if (item?.month === '3') {
                      setSelectedStartDate(now);
                      setSelectedEndDate(addMonthThree);
                    } else {
                      setSelectedStartDate('');
                      setSelectedEndDate('');
                    }
                  }}
                  style={[
                    buttonStyles.dateSortItem,
                    selectedMonth === item?.month
                      ? buttonStyles.isSelected
                      : null,
                  ]}>
                  <Text
                    style={[
                      buttonStyles.roomInfoTxt,
                      selectedMonth === item?.month
                        ? buttonStyles.isSelectedTxt
                        : null,
                    ]}>
                    {item?.month}{' '}
                    {item?.month === t('common:all') ? null : t('common:month')}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
          <View style={[myStyles.cntWrap]}>
            <Text style={[myStyles.walletTxt2, textStyles.bold]}>
              {t('common:total')}{' '}
              <Text style={[textStyles.blueBold]}>
                {`${totalCnt}`} {t('common:totalCases')}
              </Text>
            </Text>
          </View>
        </View>
      </View>
    );
  };

  const renderItem = ({item}) => {
    return (
      <TouchableOpacity
        onPress={() => {
          {
            //   ? navigation2.navigate('VisitPlanDetail', {
            //     resv_seq: item?.resv_seq,
            //     order_seq: item?.order_seq,
            //     expd_sche_id: item?.expd_sche_id,
            //     order_no: item?.order_no,
            //     resv_stat_cd: item?.resv_stat_cd,
            //   })
            //   : item.resv_status === 'Visited'
            //     ? navigation2.navigate('VisitEndDetail')
            //     : navigation2.navigate('RefundDetail',
            //     {
            //       resv_seq: item?.resv_seq,
            //       order_seq: item?.order_seq,
            //       expd_sche_id: item?.expd_sche_id,
            //       order_no: item?.order_no,
            //       resv_stat_cd: item?.resv_stat_cd,
            //     });
            navigation2.navigate('VisitPlanDetail', {
              resv_seq: item?.resv_seq,
              order_seq: item?.order_seq,
              expd_sche_id: item?.expd_sche_id,
              order_no: item?.order_no,
              resv_stat_cd: item?.resv_stat_cd,
            });
          }
          // navigation.navigate('VisitPlanDetail');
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
                <Text style={[reserveDtStyles.roomInfoTxt]}>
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
                <Text style={[reserveDtStyles.roomInfoTxt]}>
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
                <Text style={[reserveDtStyles.roomInfoTxt]}>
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
      <View style={layoutStyles.pageBottom}>
        <View style={[reserveDtStyles.contWrap]}>
          <FlatList
            data={bookingListLoading ? null : visitPlans}
            ListHeaderComponent={renderHeader()}
            showsVerticalScrollIndicator={false}
            renderItem={renderItem}
            ListEmptyComponent={
              bookingListLoading ? (
                <BookingListLoader />
              ) : visitPlans?.length === 0 ? (
                <EmptyComponent>{t('common:noHistory')}</EmptyComponent>
              ) : null
            }
          />
        </View>
      </View>
      <ModalComponent modalVisible={calendar1} setModalVisible={setCalendar1}>
        <View style={{height: '80%'}}>
          <CalendarPicker
            startFromMonday={true}
            minDate={new Date(2018, 1, 1)}
            maxDate={new Date(2050, 6, 3)}
            weekdays={['Mon', 'Tue', 'Wed', 'Thur', 'Fri', 'Sat', 'Sun']}
            months={[
              'January',
              'Febraury',
              'March',
              'April',
              'May',
              'June',
              'July',
              'August',
              'September',
              'October',
              'November',
              'December',
            ]}
            previousTitle={t('common:previous')}
            nextTitle={t('common:next')}
            selectedDayColor="#2c40ff"
            selectedDayTextColor="#ffff"
            textStyle={{
              fontFamily: 'Cochin',
              color: '#000000',
            }}
            width={340}
            onDateChange={onDateChange}
          />
        </View>
        <ButtonComponent
          onPress={() => setCalendar1(false)}
          style={[
            buttonStyles.btnDatePick,
            buttonStyles.btnDatePick,
            buttonStyles.flex1,
          ]}>
          <Text style={buttonStyles.txt}>확인</Text>
        </ButtonComponent>
      </ModalComponent>
      <ModalComponent modalVisible={calendar2} setModalVisible={setCalendar2}>
        <View style={{height: '80%'}}>
          <CalendarPicker
            startFromMonday={true}
            minDate={new Date(2018, 1, 1)}
            maxDate={new Date(2050, 6, 3)}
            weekdays={['Mon', 'Tue', 'Wed', 'Thur', 'Fri', 'Sat', 'Sun']}
            months={[
              'January',
              'Febraury',
              'March',
              'April',
              'May',
              'June',
              'July',
              'August',
              'September',
              'October',
              'November',
              'December',
            ]}
            previousTitle={t('common:previous')}
            nextTitle={t('common:next')}
            selectedDayColor="#2c40ff"
            selectedDayTextColor="#ffff"
            textStyle={{
              fontFamily: 'Cochin',
              color: '#000000',
            }}
            width={340}
            onDateChange={onDateChange2}
          />
        </View>
        <ButtonComponent
          onPress={() => setCalendar2(false)}
          style={[
            buttonStyles.btnDatePick,
            buttonStyles.btnDatePick,
            buttonStyles.flex1,
          ]}>
          <Text style={buttonStyles.txt}>확인</Text>
        </ButtonComponent>
      </ModalComponent>
    </SafeAreaView>
  );
};
export default ReserveList;
