import React, { useState, useEffect } from 'react';
import { View, SafeAreaView, ScrollView, StatusBar, Platform, Alert } from 'react-native';
import { useTranslation } from 'react-i18next';
import layoutStyles from '../../assets/styles/layout';
import reserveDtStyles from '../../assets/styles/reserveDetail';
import buttonStyles from '../../assets/styles/button';
import communityStyles from '../../assets/styles/community';
import myStyles from '../../assets/styles/mypage';
import Header from '../../components/Inc/HeaderComponent';
import Text from '../../components/Inc/TextComponent';
import ModalComponent from '../../components/Inc/Modal';
import ButtonComponent from '../../components/Inc/ButtonComponent';
import FastImage from 'react-native-fast-image';
import { myPageCreators } from '../Mypage/redux/myPage.action';
import { useDispatch, useSelector } from 'react-redux';
import moment from 'moment';
import { NumbersWithCommas, cutStringAfterT } from '../../utils/functions';
import { useNavigation } from '@react-navigation/native';
import { tr } from 'date-fns/locale';

const PayDetail = ({ navigation, route }) => {
  const navigation2 = useNavigation();
  const dispatch = useDispatch();
  const [modalVisible, setModalVisible] = useState(false);

  const [payCancel, setPayCancel] = useState(false);
  const { params } = route;
  const { t, i18n } = useTranslation();
  const selectedLanguageCode = i18n.language;
  const { loginUser, userDetails } = useSelector(state => state.user);


  useEffect(() => {
    dispatch(
      myPageCreators.paymentDetail({
        lang: selectedLanguageCode,
        idx: params.idx
      }),
    );
  }, []);



  const { paymentDetail, paymentCencel } = useSelector(state => state.userPage);
  const { detail } = paymentDetail;



  useEffect(() => {
    if (payCancel === true) {
      dispatch(
        myPageCreators.paymentCancellation({
          lang: selectedLanguageCode,
          api_body: {
            tid: detail?.pay_tran_id,
            cancelAmt: detail?.pay_amount,
            order_no: detail?.order_no,
            pay_dtm: detail?.EdiDate
          }
        }),
      );
    }
  }, [payCancel]);

  useEffect(() => {
    if (payCancel === true) {
      if (paymentCencel?.messageCode === 200) {
        if (paymentCencel?.data?.ResultCode === "2001" || paymentCencel?.data?.ResultCode === "2211" || paymentCencel?.data?.ResultCode === 2001 || paymentCencel?.data?.ResultCode === 2211) {
          Alert.alert(                // 첫번째 text: 타이틀 제목
            t('common:paymentCancel'),
            t('common:paymentCancelSuccess'),                       // 두번째 text: 그 밑에 작은 제목
            [
              { text: "ok", onPress: () => move() }, //버튼 제목
              // 이벤트 발생시 로그를 찍는다
            ],
            { cancelable: false }
          );
        } else {
          Alert.alert(t('common:paymentCancelFail'));
        }
      }
    }
  }, [paymentCencel]);

  const move = () => {
    setPayCancel(false);
    navigation.replace('PayList');
  }

  //pay_state ,pay_method
  const fnOpenModal = () => {
    setModalVisible(true);
  };

  if (Platform.OS === 'android') {
    StatusBar.setBackgroundColor("#000");
    // StatusBar.setTranslucent(false);
    StatusBar.setBarStyle("light-content");
  }

  const sdate = moment(detail?.sdate).subtract(1, 'days').format('YYYY-MM-DD');
  const edate = moment(detail?.edate).subtract(1, 'days').format('YYYY-MM-DD');
  const reg_date = moment(detail?.reg_date).subtract(1, 'days').format('YYYY-MM-DD');

  return (
    <SafeAreaView style={[layoutStyles.container, layoutStyles.containerBlack]}>
      <StatusBar translucent={false} backgroundColor={"#000"} barStyle={"light-content"} />
      <View style={layoutStyles.container}>
        <Header title={t('common:golfTripPaymentDetails')} />
        <ScrollView>
          <View style={layoutStyles.pageBottom}>
            <View style={communityStyles.contWrap}>
              <View style={reserveDtStyles.infoBox}>
                <Text style={[communityStyles.title, communityStyles.itemTit]}>
                  {t('common:payInfo')}
                </Text>
                <View style={[layoutStyles.icoBlack, layoutStyles.posRight]}>
                  <Text style={layoutStyles.icoBlackTxt}>
                    {
                      detail?.pay_state === 'PV00' ? t('common:waitingPayment')
                        : detail?.pay_state === 'PV01' ? t('common:completePayment')
                          : detail?.pay_state === 'PV02' ? t('common:paymentFail2')
                            : detail?.pay_state === 'PV03' ? t('common:waiting_deposit')
                              : detail?.pay_state === 'PV04' ? t('common:refundCompleted')
                                : detail?.pay_state === 'PV06' ? t('common:canceled')
                                  : t('common:deposit_complete')

                    }
                  </Text>
                </View>
              </View>
              <View style={[layoutStyles.flexRowStart]}>
                <FastImage
                  // source={require('../../assets/img/img_special_banner.png')}
                  source={{ uri: detail?.thumbnai_url }}
                  style={reserveDtStyles.infoThumbnail}
                />
                <View style={communityStyles.itemBox}>
                  <Text
                    style={[
                      communityStyles.title,
                      [communityStyles.title, communityStyles.itemTit],
                    ]}>
                    {detail?.title}
                  </Text>
                  <Text style={communityStyles.date}>
                    {sdate} ~ {edate}
                  </Text>
                  <Text style={communityStyles.txt}>
                    {detail?.brief_introduction}
                  </Text>
                  <Text style={communityStyles.price}>
                    {NumbersWithCommas(detail?.amount)}{t('common:currency')}
                  </Text>
                </View>
              </View>
            </View>

            <View style={myStyles.detailBorderWrap}>
              <View style={reserveDtStyles.infoBox}>
                <Text style={[communityStyles.title, communityStyles.itemTit]}>
                  결제 정보
                </Text>
              </View>
              <View style={[reserveDtStyles.infoBox]}>
                <Text style={reserveDtStyles.infoTxt}>{t('common:')}</Text>
                <Text style={reserveDtStyles.infoTxt}>
                  {NumbersWithCommas(detail?.amount)}{t('common:currency')}
                </Text>
              </View>
              <View style={[reserveDtStyles.infoBox, reserveDtStyles.total2]}>
                <Text style={reserveDtStyles.infoTxt}>
                  {t('common:totalPrice')}
                </Text>
                <Text style={reserveDtStyles.roomTxt}>
                  {NumbersWithCommas(detail?.amount)}{t('common:currency')}
                </Text>
              </View>
              {/**결제 방식 시작*/}
              <View style={[reserveDtStyles.infoBox, reserveDtStyles.total2]}>

                {detail?.pay_method === 2 ?
                  <>
                    <Text style={reserveDtStyles.infoTxt}>{t('common:paidWay')}</Text>
                    <View>
                      <Text style={reserveDtStyles.infoTxt}>
                        {t('common:creditCard')}
                      </Text>
                      {/* <Text style={reserveDtStyles.infoTxt}>
                        국민:252-58-41575 (김와플)
                      </Text> */}
                    </View>
                  </>
                  :
                  <>
                    <Text style={reserveDtStyles.infoTxt}>{t('common:paidWay')}</Text>
                    <View>
                      <Text style={reserveDtStyles.infoTxt}>
                        {t('common:deposit')}
                      </Text>
                      <Text style={reserveDtStyles.infoTxt}>
                        {detail?.bank}:{detail?.account_number} ({detail?.name})
                      </Text>
                    </View>
                  </>

                }

              </View>
              {/**결제 방식 끝*/}
              <View style={[reserveDtStyles.infoBox]}>
                <Text style={reserveDtStyles.infoTxt}>
                  {t('common:depositorName')}
                </Text>
                <Text style={reserveDtStyles.infoTxt}>{detail?.buyer_name}</Text>
              </View>
              <View style={[reserveDtStyles.infoBox]}>
                <Text style={reserveDtStyles.infoTxt}>
                  {t('common:applicationDate')}
                </Text>
                <Text style={reserveDtStyles.infoTxt}>{reg_date}</Text>
              </View>
              <View style={[reserveDtStyles.infoBox]}>
                <Text style={reserveDtStyles.infoTxt}>
                  {t('common:paymentStatus')}
                </Text>
                <Text style={reserveDtStyles.infoTxt}>
                  {
                    detail?.pay_state === 'PV00' ? t('common:waitingPayment')
                      : detail?.pay_state === 'PV01' ? t('common:completePayment')
                        : detail?.pay_state === 'PV02' ? t('common:paymentFail2')
                          : detail?.pay_state === 'PV03' ? t('common:waiting_deposit')
                            : detail?.pay_state === 'PV04' ? t('common:refundCompleted')
                              : detail?.pay_state === 'PV06' ? t('common:canceled')
                                : t('common:deposit_complete')

                  }
                  {/* {t('common:waitingPayment')} */}
                </Text>
              </View>
            </View>

            {detail?.cash_receipts === 0 ?
              null
              :
              <View style={myStyles.detailBorderWrap}>
                <View style={reserveDtStyles.infoBox}>
                  <Text style={[communityStyles.title, communityStyles.itemTit]}>
                    {t('common:cashReceiptApplicationInfo')}
                  </Text>
                </View>
                <View style={[reserveDtStyles.infoBox]}>
                  <Text style={reserveDtStyles.infoTxt}>
                    {t('common:applicationInfo')}
                  </Text>
                  <Text style={reserveDtStyles.infoTxt}>
                    {detail?.cash_receipts === 1 ? <>{t('common:personalDeduction')} ({t('common:phoneNumber')}) </> : t('common:BusinessSpending')}
                  </Text>
                </View>
                <View style={[reserveDtStyles.infoBox]}>
                  <Text style={reserveDtStyles.infoTxt}>
                    {t('common:applicationNumber')}
                  </Text>
                  <Text style={reserveDtStyles.infoTxt}>{detail?.businessNumber}</Text>
                </View>
              </View>
            }

          </View>
        </ScrollView>

        {detail?.pay_method === 2 && detail?.pay_state === 'PV01' ?
          <ButtonComponent

            title={t('common:paymentCancel')}
            onPress={() =>
              Alert.alert(
                t('common:paymentCancel'),
                t('common:paymentCancelBody'),
                [
                  {
                    text: t('common:cancel'),
                    onPress: () => { },
                    style: 'cancel',
                  },
                  {
                    text: t('common:check'),
                    onPress: () => { setPayCancel(!payCancel) },
                    style: 'destructive',
                  },
                ],
                {
                  cancelable: true,
                  onDismiss: () => { },
                },
              )}
            style={[buttonStyles.bgBlue, buttonStyles.btnBdrNone]}
            textType={[buttonStyles.fontWhite]}
          />
          :
          null
        }
        {detail?.pay_method === 1 && detail?.pay_state === 'PV05' ?
          <ButtonComponent
            title={t('common:refund')}
            onPress={() => navigation.navigate('Pay')}
            style={[buttonStyles.bgBlue, buttonStyles.btnBdrNone]}
            textType={[buttonStyles.fontWhite]}
          />
          :
          null
        }

      </View>
    </SafeAreaView>
  );
};
export default PayDetail;
