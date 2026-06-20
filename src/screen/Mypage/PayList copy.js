import React, { useState, useEffect } from 'react';
import { View, SafeAreaView, ScrollView, TouchableOpacity, StatusBar, Platform, FlatList, Alert } from 'react-native';
import { useTranslation } from 'react-i18next';
import commonStyles from '../../assets/styles/common';
import layoutStyles from '../../assets/styles/layout';
import formStyles from '../../assets/styles/form';
import textStyles from '../../assets/styles/text';
import buttonStyles from '../../assets/styles/button';
import communityStyles from '../../assets/styles/community';
import myStyles from '../../assets/styles/mypage';
import Header from '../../components/Inc/HeaderComponent';
import Text from '../../components/Inc/TextComponent';
import ModalComponent from '../../components/Inc/Modal';
import ButtonComponent from '../../components/Inc/ButtonComponent';
import FastImage from 'react-native-fast-image';
import EmptyComponent from '../../components/Inc/EmptyComponent';
import { myPageCreators } from '../Mypage/redux/myPage.action';
import { useDispatch, useSelector } from 'react-redux';
import moment from 'moment';
import CalendarPicker from 'react-native-calendar-picker';

//feedStates

const PayList = ({ navigation, route }) => {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const selectedLanguageCode = i18n.language;
  const { loginUser, userDetails } = useSelector(state => state.user);
  const [sdate, setSdate] = useState('');
  const [edate, setEdate] = useState('');
  const [payState, setPayState] = useState('');
  const [calendar1, setCalendar1] = useState(false);
  const [calendar2, setCalendar2] = useState(false);
  const [choiceCal, setChoiceCal] = useState('all');

  useEffect(() => {
    dispatch(
      myPageCreators.paymentList({
        lang: selectedLanguageCode,
        user_seq: userDetails.user_seq
      }),
    );
  }, []);

  const { paymentList } = useSelector(state => state.userPage);
  const { totalCnt, dataList } = paymentList;

  if (Platform.OS === 'android') {
    StatusBar.setBackgroundColor("#000");
    // StatusBar.setTranslucent(false);
    StatusBar.setBarStyle("light-content");
  }


  useEffect(() => {

    SearchApi();

  }, [payState]);


  const SearchApi = value => {
    if (!sdate && edate) {

      Alert.alert(
        ' ',
        t('common:search_start_date'),
        [
          {
            text: 'ok',
            onPress: () => { },
            style: 'cancel',
          },
        ],
        {
          cancelable: false,
        },
      );
      return false;
    }
    dispatch(
      myPageCreators.paymentList({
        lang: selectedLanguageCode,
        user_seq: userDetails.user_seq,
        pay_state: payState,
        sdate: sdate,
        edate: edate
      }),
    );
  };

  const onDateChange = (date, type) => {
    setSdate(date.format('YY-MM-DD'));
  };

  const onDateChange2 = (date, type) => {
    setEdate(date.format('YYYY-MM-DD'));
  };

  const setCalendar = (ty) => {
    const today = moment().format('YYYY-MM-DD')
    if (ty === 'all') {
      setSdate('');
      setEdate('');
      setChoiceCal('all');

    } else if (ty === '1') {
      setSdate(moment(today).subtract(1, 'months').format('YYYY-MM-DD'));
      setEdate(today);
      setChoiceCal('1');

    } else if (ty === '3') {
      setSdate(moment(today).subtract(3, 'months').format('YYYY-MM-DD'));
      setEdate(today);
      setChoiceCal('3');
    }

  }
  //PayComplete
  const renderItem = ({ item, index }) => {
    const EdiDate = item.EdiDate ? moment(item.EdiDate).format('YYYY-MM-DD') : null;
    const reg_date = moment(item.reg_date).format('YYYY-MM-DD');
    return (
      <TouchableOpacity
        onPress={() => navigation.navigate('PayDetail', {
          idx: item.idx
        })}
      >
        <View style={[communityStyles.item]}>
          <View style={layoutStyles.flexRowStart}>
            <View style={communityStyles.imgBox}>
              <FastImage
                // source={require('../../assets/img/img_special_banner.png')}
                source={{ uri: item.thumbnai_url }}//thumbnai_url
                style={communityStyles.infoThumbnail}
              />
            </View>
            <View style={communityStyles.itemBox}>
              <Text
                style={[communityStyles.title, communityStyles.itemTit]}>
                {item.title}
              </Text>
              <Text
                style={[communityStyles.title, communityStyles.itemTit]}>
                {item.amount}
              </Text>
              <Text style={communityStyles.date}>
                {t('common:applicationDate')} : {reg_date}
              </Text>
              <Text style={communityStyles.date}>
                {t('common:completePayment')} : {EdiDate}
              </Text>
              <View
                style={[layoutStyles.icoBlack, layoutStyles.posRight]}>
                <Text style={layoutStyles.icoBlackTxt}>
                  {
                    item?.pay_state === 'PV00' ? t('common:waitingPayment')
                    : item?.pay_state === 'PV01' ? t('common:completePayment')
                      : item?.pay_state === 'PV02' ? t('common:paymentFail2')
                        : item?.pay_state === 'PV03' ? t('common:canceled')
                          : item?.pay_state === 'PV05' ? t('common:deposit_complete'):
                          t('common:refundCompleted')
                  }
                </Text>
              </View>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };
  return (
    <SafeAreaView style={[layoutStyles.container, layoutStyles.containerBlack]}>
      <StatusBar translucent={false} backgroundColor={"#000"} barStyle={"light-content"} />
      <View style={layoutStyles.container}>
        <Header title={t('common:productPaymentDetails')} />
        <ScrollView>
          <View style={layoutStyles.pageBottom}>
            <View style={[layoutStyles.tab, communityStyles.tab]}>
              {/* tab selected : add 'layoutStyles.isSelected, layoutStyles.isSelectedTxt' */}
              <TouchableOpacity
                style={[layoutStyles.link, layoutStyles.isSelected]}>
                <Text style={[layoutStyles.linkTxt, layoutStyles.isSelectedTxt]}>
                  {t('common:packageTravelProducts')}
                </Text>
              </TouchableOpacity>
              {/* <TouchableOpacity style={[layoutStyles.link]}>
                <Text style={[layoutStyles.linkTxt]}>{t('common:special')}</Text>
              </TouchableOpacity> */}
              <TouchableOpacity style={[layoutStyles.link]}>
                <Text style={[layoutStyles.linkTxt]}>
                  {t('common:golfTrip')}
                </Text>
              </TouchableOpacity>
            </View>
            <View style={[layoutStyles.paddingWrap]}>
              <Text
                style={[formStyles.comTextLabel, formStyles.comTextDateLabel]}>
                WAFL {t('common:useHistory')}
              </Text>
              <View style={[buttonStyles.wrap]}>
                {/* setSdate */}
                {/* <ButtonComponent
                  style={[buttonStyles.btnDatePick, buttonStyles.flex1]}
                  afterIcon={require('../../assets/img/icon_calendar.png')}
                  afterIconType={buttonStyles.btnDatePickIcon}>
                  <Text style={buttonStyles.txt}>23.04.01</Text>
                </ButtonComponent> */}
                <ButtonComponent
                  onPress={() => setCalendar1(true)}
                  style={[
                    buttonStyles.btnDatePick,
                    buttonStyles.btnDatePick,
                    buttonStyles.flex1,
                  ]}
                  afterIcon={require('../../assets/img/icon_calendar.png')}
                  afterIconType={buttonStyles.btnDatePickIcon}>
                  <Text style={buttonStyles.txt}>{`${sdate}`}</Text>
                </ButtonComponent>
                <Text style={buttonStyles.ico}>~</Text>
                {/* <ButtonComponent
                  style={[buttonStyles.btnDatePick, buttonStyles.flex1]}
                  afterIcon={require('../../assets/img/icon_calendar.png')}
                  afterIconType={buttonStyles.btnDatePickIcon}>
                  <Text style={buttonStyles.txt}>23.05.01</Text>
                </ButtonComponent> */}
                <ButtonComponent
                  onPress={() => setCalendar2(true)}
                  style={[buttonStyles.btnDatePick, buttonStyles.flex1]}
                  afterIcon={require('../../assets/img/icon_calendar.png')}
                  afterIconType={buttonStyles.btnDatePickIcon}>
                  <Text style={buttonStyles.txt}>{`${edate}`}</Text>
                </ButtonComponent>
                <ButtonComponent
                  onPress={() => SearchApi()}
                  title={t('common:serchBtn')}
                  style={[buttonStyles.bgBlue, buttonStyles.btnDateCheck]}
                  textType={[buttonStyles.fontWhite, buttonStyles.font15]}
                />
              </View>
              <View style={buttonStyles.dateSortWrap}>
                <View
                  style={[buttonStyles.dateSortItem, choiceCal === 'all' ? buttonStyles.isSelected : null]}>
                  <TouchableOpacity
                    onPress={() => setCalendar('all')}
                  >
                    <Text
                      style={[
                        buttonStyles.dateSortItemTxt,
                        choiceCal === 'all' ?
                          buttonStyles.isSelectedTxt : null
                      ]}>
                      {t('common:all')}
                    </Text>
                  </TouchableOpacity>
                </View>
                <View style={[buttonStyles.dateSortItem, choiceCal === '1' ? buttonStyles.isSelected : null]}>
                  <TouchableOpacity
                    onPress={() => setCalendar('1')}
                  >
                    <Text style={[buttonStyles.dateSortItemTxt, choiceCal === '1' ?
                      buttonStyles.isSelectedTxt : null]}>
                      1{t('common:month')}
                    </Text>
                  </TouchableOpacity>
                </View>
                <View style={[buttonStyles.dateSortItem, choiceCal === '3' ? buttonStyles.isSelected : null]}>
                  <TouchableOpacity
                    onPress={() => setCalendar('3')}
                  >
                    <Text style={[buttonStyles.dateSortItemTxt, choiceCal === '3' ?
                      buttonStyles.isSelectedTxt : null]}>
                      3{t('common:month')}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
            <View style={[layoutStyles.flexRowStart, myStyles.listTop]}>
              <Text style={[myStyles.walletTxt2, textStyles.bold]}>
                {t('common:total')}{' '}
                <Text style={[textStyles.blueBold]}>
                  {totalCnt ? totalCnt : 0}{t('common:totalCases')}
                </Text>
              </Text>
              <View style={[layoutStyles.flexRowStart, layoutStyles.posRight]}>
                <TouchableOpacity
                  onPress={() => {
                    if (payState === 'PV00') {
                      setPayState('')
                    } else {
                      setPayState('PV00')
                    }

                  }
                  }
                >
                  <Text style={[myStyles.walletTabTxt, payState === 'PV00' ? myStyles.isSelectedTxt : '']}>
                    {t('common:waitingPayment')}
                  </Text>
                </TouchableOpacity>
                <View style={commonStyles.bar} />
                <TouchableOpacity
                  onPress={() => {
                    if (payState === 'PV01') {
                      setPayState('')
                    } else {
                      setPayState('PV01')
                    }

                  }}
                >
                  <Text style={[myStyles.walletTabTxt, payState === 'PV01' ? myStyles.isSelectedTxt : '']}>
                    {t('common:completePayment')}
                  </Text>
                </TouchableOpacity>
                <View style={commonStyles.bar} />
                <TouchableOpacity
                  onPress={() => {
                    if (payState === 'PV02') {
                      setPayState('')
                    } else {
                      setPayState('PV02')
                    }

                  }}
                >
                  <Text style={[myStyles.walletTabTxt, payState === 'PV02' ? myStyles.isSelectedTxt : '']}>{t('common:cancel')}</Text>
                </TouchableOpacity>
                <View style={commonStyles.bar} />
                <TouchableOpacity
                  onPress={() => {
                    if (payState === 'PV04') {
                      setPayState('')
                    } else {
                      setPayState('PV04')
                    }

                  }}
                >
                  <Text style={[myStyles.walletTabTxt, payState === 'PV04' ? myStyles.isSelectedTxt : '']}>
                    {t('common:refundTab')}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
            {/* data */}
            <View style={[layoutStyles.paddingWrap]}>

              <FlatList
                data={dataList}
                renderItem={renderItem}
                // horizontal
                showsHorizontalScrollIndicator={false}
              />
              {/* <View style={[communityStyles.item]}>
                <TouchableOpacity
                  onPress={() => navigation.navigate('PayDetail')}>
                  <View style={layoutStyles.flexRowStart}>
                    <View style={communityStyles.imgBox}>
                      <FastImage
                        source={require('../../assets/img/img_special_banner.png')}
                        style={communityStyles.infoThumbnail}
                      />
                    </View>
                    <View style={communityStyles.itemBox}>
                      <Text
                        style={[communityStyles.title, communityStyles.itemTit]}>
                        골프 프리미엄 멤버골프 프리미엄 멤버십 모집
                      </Text>
                      <Text
                        style={[communityStyles.title, communityStyles.itemTit]}>
                        15,000,000{t('common:currency')}
                      </Text>
                      <Text style={communityStyles.date}>
                        2023.03.01 ~ 2023.05.01
                      </Text>
                      <View
                        style={[layoutStyles.icoBlack, layoutStyles.posRight]}>
                        <Text style={layoutStyles.icoBlackTxt}>
                          {t('common:waitingPayment')}
                        </Text>
                      </View>
                    </View>
                  </View>
                </TouchableOpacity>
              </View> */}
              {/*               
              <View style={[communityStyles.item]}>
                <TouchableOpacity
                  onPress={() => navigation.navigate('PayComplete')}>
                  <View style={layoutStyles.flexRowStart}>
                    <View style={communityStyles.imgBox}>
                      <FastImage
                        source={require('../../assets/img/img_special_banner.png')}
                        style={communityStyles.infoThumbnail}
                      />
                    </View>
                    <View style={communityStyles.itemBox}>
                      <Text
                        style={[communityStyles.title, communityStyles.itemTit]}>
                        3월 기획전 프리미엄 패키지 많이 이용해주세요
                      </Text>
                      <Text
                        style={[communityStyles.title, communityStyles.itemTit]}>
                        300,000
                      </Text>
                      <Text style={communityStyles.date}>
                        {t('common:applicationDate')} : 2023.03.01
                      </Text>
                      <Text style={communityStyles.date}>
                        {t('common:completePayment')} : 2023.05.01
                      </Text>
                      <View
                        style={[layoutStyles.icoBlack, layoutStyles.posRight]}>
                        <Text style={layoutStyles.icoBlackTxt}>
                          {t('common:completePayment')}
                        </Text>
                      </View>
                    </View>
                  </View>
                </TouchableOpacity>
              </View>
              <View style={[communityStyles.item]}>
                <TouchableOpacity
                  onPress={() => navigation.navigate('SpecialPriceDetail')}>
                  <View style={layoutStyles.flexRowStart}>
                    <View style={communityStyles.imgBox}>
                      <FastImage
                        source={require('../../assets/img/img_special_banner.png')}
                        style={communityStyles.infoThumbnail}
                      />
                    </View>
                    <View style={communityStyles.itemBox}>
                      <Text
                        style={[communityStyles.title, communityStyles.itemTit]}>
                        3월 기획전 프리미엄 패키지 많이 이용해주세요
                      </Text>
                      <Text
                        style={[communityStyles.title, communityStyles.itemTit]}>
                        300,000
                      </Text>
                      <Text style={communityStyles.date}>
                        {t('common:applicationDate')} : 2023.03.01
                      </Text>
                      <Text style={communityStyles.date}>
                        {t('common:completePayment')} : 2023.05.01
                      </Text>
                      <View
                        style={[layoutStyles.icoBlack, layoutStyles.posRight]}>
                        <Text style={layoutStyles.icoBlackTxt}>
                          {t('common:canceled')}
                        </Text>
                      </View>
                    </View>
                  </View>
                </TouchableOpacity>
              </View>
              <View style={[communityStyles.item]}>
                <TouchableOpacity
                  onPress={() => navigation.navigate('SpecialPriceDetail')}>
                  <View style={layoutStyles.flexRowStart}>
                    <View style={communityStyles.imgBox}>
                      <FastImage
                        source={require('../../assets/img/img_special_banner.png')}
                        style={communityStyles.infoThumbnail}
                      />
                    </View>
                    <View style={communityStyles.itemBox}>
                      <Text
                        style={[communityStyles.title, communityStyles.itemTit]}>
                        3월 기획전 프리미엄 패키지 많이 이용해주세요
                      </Text>
                      <Text
                        style={[communityStyles.title, communityStyles.itemTit]}>
                        300,000
                      </Text>
                      <Text style={communityStyles.date}>
                        {t('common:applicationDate')} : 2023.03.01
                      </Text>
                      <View
                        style={[layoutStyles.icoBlack, layoutStyles.posRight]}>
                        <Text style={layoutStyles.icoBlackTxt}>
                          {t('common:refundCompleted')}
                        </Text>
                      </View>
                    </View>
                  </View>
                </TouchableOpacity>
              </View> */}
            </View>
            {/* no data */}
            {/* <EmptyComponent>{t('common:noPaymentDetails')}</EmptyComponent> */}
          </View>
        </ScrollView>
      </View>
      <ModalComponent modalVisible={calendar1} setModalVisible={setCalendar1}>
        <View style={{ height: '80%' }}>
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
        <View style={{ height: '80%' }}>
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
export default PayList;
