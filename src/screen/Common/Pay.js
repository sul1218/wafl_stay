/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  View,
  SafeAreaView,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  StatusBar,
  Platform,
  ActivityIndicator,
  StyleSheet,
  Linking,
  FlatList
} from 'react-native';
import { useTranslation, } from 'react-i18next';
import Checkbox from 'react-native-bouncy-checkbox';
import BouncyCheckbox from "react-native-bouncy-checkbox";
import layoutStyles from '../../assets/styles/layout'; //layout style
import buttonStyles from '../../assets/styles/button'; //button style
import loginStyles from '../../assets/styles/login'; //login style
import textStyles from '../../assets/styles/text'; //text style
import formStyles from '../../assets/styles/form'; //form style
import communityStyles from '../../assets/styles/community';
import reserveDtStyles from '../../assets/styles/reserveDetail'; //reserve style
import reserveStyles from '../../assets/styles/reserve'; //reserve style
import { useNavigation } from '@react-navigation/native';
import Text from '../../components/Inc/TextComponent'; //text component
import Header from '../../components/Inc/HeaderComponent'; //header component
import ButtonComponent from '../../components/Inc/ButtonComponent'; //button component
import ModalComponent from '../../components/Inc/Modal'; //Modal
import Dropdown from '../../components/Inc/Dropdown';
import { useDispatch, useSelector } from 'react-redux';
import { hotelDetailCreators } from '../Reserve/HotelDetail/redux/hotelDetail.action';
import Agree from '../../components/Inc/AgreeComponent'; //Agree
import ModalPay from '../Reserve/_ModalPay'; //Modal Pay
import FastImage from 'react-native-fast-image';
import { NumbersWithCommas, cutStringAfterT } from '../../utils/functions';
import { overseasTravelCreators } from '../Overseas/redux/overseasTravel.action';
import format from 'date-format';
import CryptoJS from 'crypto-js';
import { BASE_URL } from '../../config';
import qs from 'qs';
import axios from 'axios';
import Cheerio from 'react-native-cheerio';
import WebView from 'react-native-webview';
import { SafeAreaInsetsContext } from 'react-native-safe-area-context';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { checkPaymentStatusApi } from '../Overseas/redux/overseasTravel.api';

// Reservation detail - Planned
const Pay = ({ navigation, route }) => {
  const navigation2 = useNavigation();
  const { t, i18n } = useTranslation();
  const [checkboxState, setCheckboxState] = React.useState(false);
  const [cashReceipts, setCashReceipts] = React.useState(0);
  const [cashReceiptsBool, setCashReceiptsBool] = React.useState(true);
  const [selected, setSelected] = useState({
    label: t('common:phoneNumber'),
    value: '0',
  });
  const [selectedAccount, setSelectedAccount] = useState({});
  const [visible, setVisible] = useState({});
  const selectedLanguageCode = i18n.language;
  const detail = route?.params;
  const dispatch = useDispatch();
  const { loginUser, user, userDetails } = useSelector(state => state.user);
  const [modalVisiblePay, setModalVisiblePay] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalVisiblePrivate, setModalVisiblePrivate] = useState(false);
  const [depositorName, setDepositorName] = useState(userDetails.user_name); //user_name
  const [depositorEmail, setDepositorEmail] = useState(userDetails.user_email);//user_email
  const [PayCheck, setPayCheck] = useState(false);
  const [phone, setPhone] = useState('');
  const [businessNumber, setBusinessNumber] = useState('');
  const [checkboxes, setCheckboxes] = useState({
    isCheckedAll: false,
    isCheckedOne: false,
    isCheckedTwo: false,
    isCheckedThree: false,
  });
  const [isFinishedTransaction, setIsFinishedTransaction] = useState(false);

  const webviewDefaultSource = { uri: 'about:blank' };
  const [webviewSource, setWebviewSource] = useState(webviewDefaultSource);
  const [isWebViewVisible, setIsWebViewVisible] = useState(false);

  const { payMethod } = useSelector(state => state?.hotelDetail);
  const { packageDetail, inserData, accountList } = useSelector(state => state?.overseasTravels);
  const { packagePaymentLoading } = useSelector(state => state?.loadingStates);

  const Data = packageDetail?.data?.Data[0];
  const thumbnailData = packageDetail?.data?.thumbnail[0];

  useEffect(() => {
    if (Data?.payment_method === 0) {
      dispatch(
        hotelDetailCreators.payMethod({
          per_page: 0,
          curr_page: 1,
          code_type: 'PAY_METHOD',
          lang: selectedLanguageCode,
        })
      )
    } else {
      dispatch(
        overseasTravelCreators.accountList({
          lang: selectedLanguageCode,
        })
      )

    }
  }, []);

  useEffect(() => {
    console.log(inserData?.data?.order_no);
    if (Data?.payment_method === 0) {
      if (inserData?.messageCode === 200 && PayCheck === true) {
        if (inserData?.data?.insertId != 0) {
          requestNicepay(
            nicepaySerializedData,
            setWebviewSource,
            setIsWebViewVisible,
          );
        }
      }
    } else {
      //페이지 이동
      if (inserData?.messageCode === 200 && PayCheck === true) {
        if (inserData?.data?.insertId != 0) {


          navigation2.navigate('PayOk', {
            info: {
              pay_method: Data.payment_method,
              name: userDetails.user_name,
              amount: Data?.amount,
              account: selectedAccount?.label
            }
          })
        }
      }
    }


  }, [inserData, PayCheck]);


  const handleCheckAllClick = () => {
    const { isCheckedAll } = checkboxes;
    const updatedCheckboxes = {
      ...checkboxes,
      isCheckedAll: !isCheckedAll,
      isCheckedOne: !isCheckedAll,
      isCheckedTwo: !isCheckedAll,
      isCheckedThree: !isCheckedAll,
    };
    setCheckboxes(updatedCheckboxes);
  };

  const handleCheckboxClick = checkboxName => {
    setCheckboxes(prevCheckboxes => ({
      ...prevCheckboxes,
      [checkboxName]: !prevCheckboxes[checkboxName],
    }));
  };
  const fnOpenModalPay = () => {
    setModalVisiblePay(true);
  };
  const fnOpenModal = () => {
    setModalVisible(true);
  };
  const fnOpenModalPrivate = () => {
    setModalVisiblePrivate(true);
  };
  // const data = [{ label: '국민은행 : 252-58-41575 (김와플)', value: '0' }];
  const data = accountList?.data?.dataList;
  const CashReceiptsData = [
    { label: t('common:phoneNumber'), value: '0' },
    { label: t('common:cashReceiptCardNumber'), value: '1' },
  ];
  const [paymentSelected, setPaymentSelected] = useState([]);

  const handlePayment = code => {

    if (paymentSelected.includes(code)) {
      setPaymentSelected(paymentSelected.filter(fill => fill !== code));
    } else {
      setPaymentSelected([code]);
    }
  };

  let insertId = inserData ? inserData?.data?.order_no : 0;

  const orderNoForTransactionChecking = useMemo(
    () => (insertId ? [insertId] : ''),
    [insertId],
  );

  const clearPaymentInfo = useCallback(
    (transactionStatus = false) => {
      setIsFinishedTransaction(transactionStatus);
      dispatch(hotelDetailCreators.setOrderNo(''));
      dispatch(hotelDetailCreators.setGoodsName(''));
      dispatch(hotelDetailCreators.setResvEmail(''));
      dispatch(hotelDetailCreators.setPayTgAmount(0));
      //dispatch 
    },
    [isFinishedTransaction],
  );

  const headers = {
    'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8',
    'Accept-Charset': 'utf-8',
  };

  const handlePaymentMethod = () => {
    if (Data?.payment_method === 0 && paymentSelected.length === 0) {
      if (paymentSelected.length === 0) {
        Alert.alert(
          ' ',
          t('common:requiredPayMethod'),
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
      }
    } else
      if (Data?.payment_method === 1 && !selectedAccount?.value) {
        if (!selectedAccount?.value) {
          Alert.alert(
            ' ',
            t('common:SelectAccountNumber'),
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
        }
      } else

        if (depositorName === '') {
          Alert.alert(
            ' ',
            t('common:enterName'),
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
        } else if (depositorEmail === '') {
          Alert.alert(
            ' ',
            t('common:enterEmail'),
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
        } else if (phone === '') {
          Alert.alert(
            ' ',
            t('common:pleaseEnterYourMobileNumber'),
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
        } else if (checkboxes.isCheckedOne === false) {
          Alert.alert(
            ' ',
            t('common:requiredTerms'),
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
        } else if (checkboxes.isCheckedTwo === false) {
          Alert.alert(
            ' ',
            'Privacy Policy required',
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
        } else {

          dispatch(
            overseasTravelCreators.packagePayment({
              idx: Data?.idx,
              lang: selectedLanguageCode,
              info: {
                user_seq: userDetails.user_seq,
                depositorName: depositorName,
                depositeAccount: selectedAccount,
                amount: Data?.amount,
                moid: Data?.idx,
                goods_name: Data?.title,
                goods_amt: Data?.amount,
                buyer_name: depositorName,
                buyer_tel: phone,
                buyer_email: depositorEmail,
                pay_state: 0,
                pay_method: Data?.state,
                pay_type: 1,
                cash_receipts: cashReceipts,
                account_idx: selectedAccount?.value,
                businessNumber: businessNumber,
                user_id: userDetails.user_id
              },
            }),
          );
          setPayCheck(true);
        } 
  };
  const handlePaymentMethodImages = item => {
    switch (item) {    
      case 'card':
        return require('../../assets/img/icon_pay_card_1.png');
      case 'ticket':
        return require('../../assets/img/icon_pay_coupon_1.png');
      case 'wafl':
        return require('../../assets/img/icon_pay_wafl_1.png');
      case 'kakao':
        return require('../../assets/img/icon_pay_kakao_1.png');
      case 'naver':
        return require('../../assets/img/icon_pay_naver_1.png');
      default:
        return null;
    }
  };
  if (Platform.OS === 'android') {
    StatusBar.setBackgroundColor('#000');
    StatusBar.setBarStyle('light-content');
  }

  const getSignData = str => {
    var encrypted = CryptoJS.SHA256(str);
    return encrypted;
  };
  const ediDate = format.asString('yyyyMMddhhmmss', new Date());

  let nicepayData = {
    GoodsName: '해외여행 제목', // 서버에서 받기, goods_name
    Amt: Data?.amount, // 서버에서 받기, pay_tg_amount
    MID: process.env.REACT_APP_MID, // 클라이언트에 상수로 선언, 나이스페이 사업자 등록 시 발급
    EdiDate: ediDate,
    Moid: inserData ? inserData?.data?.order_no : 0, // 서버에서 받기, booking_no
    BuyerName: depositorName,
    BuyerTel: phone,
    BuyerEmail: depositorEmail, // 서버에서 받기, resv_email
    SignData: getSignData(
      ediDate +
      process.env.REACT_APP_MID +
      Data?.amount +
      process.env.REACT_APP_MERCHANT_KEY,
    ).toString(),
    ReturnURL: `${BASE_URL}/booking/nice-pay2`,
  };

  let nicepaySerializedData = qs.stringify(nicepayData);

  const requestNicepay = useCallback(
    async (webviewData, setWebviewContents, setWebViewAppear) => {
      const nicepayMobileUrl = 'https://web.nicepay.co.kr/v3/v3Payment.jsp';

      const nicepayParsedHtml = form => {
        return `<!DOCTYPE html>
        <html>
        <head>
        <title>NICEPAY PAY REQUEST(UTF-8)</title>
        <meta charset="utf-8">
        <style>
          html,body {height: 500%;}
          form {overflow: hidden;}
        </style>
        <!-- PC payment window only (not required for mobile payment window)-->
        <script src="https://web.nicepay.co.kr/v3/webstd/js/nicepay-3.0.js" type="text/javascript"></script>
        <script type="text/javascript">
        //It is executed when call payment window.
        function nicepayStart(){
          // if(checkPlatform(window.navigator.userAgent) == "mobile"){
            document.payForm.action = "https://web.nicepay.co.kr/v3/v3Payment.jsp";
            document.payForm.acceptCharset="euc-kr";
            document.payForm.submit();
          // }else{
          //   goPay(document.payForm);
          // }
        }
        
        //[PC Only]When pc payment window is closed, nicepay-3.0.js call back nicepaySubmit() function <<'nicepaySubmit()' DO NOT CHANGE>>
        function nicepaySubmit(){
          document.payForm.submit();
        }
        
        //[PC Only]payment window close function <<'nicepayClose()' DO NOT CHANGE>>
        function nicepayClose(){
          alert("결제가 취소 되었습니다");
        }
        
        //pc, mobile chack script (sample code)
        function checkPlatform(ua) {
          if(ua === undefined) {
            ua = window.navigator.userAgent;
          }
          
          ua = ua.toLowerCase();
          var platform = {};
          var matched = {};
          var userPlatform = "pc";
          var platform_match = /(ipad)/.exec(ua) || /(ipod)/.exec(ua) 
            || /(windows phone)/.exec(ua) || /(iphone)/.exec(ua) 
            || /(kindle)/.exec(ua) || /(silk)/.exec(ua) || /(android)/.exec(ua) 
            || /(win)/.exec(ua) || /(mac)/.exec(ua) || /(linux)/.exec(ua)
            || /(cros)/.exec(ua) || /(playbook)/.exec(ua)
            || /(bb)/.exec(ua) || /(blackberry)/.exec(ua)
            || [];
          
          matched.platform = platform_match[0] || "";
          
          if(matched.platform) {
            platform[matched.platform] = true;
          }
          
          if(platform.android || platform.bb || platform.blackberry
              || platform.ipad || platform.iphone 
              || platform.ipod || platform.kindle 
              || platform.playbook || platform.silk
              || platform["windows phone"]) {
            userPlatform = "mobile";
          }
          
          if(platform.cros || platform.mac || platform.linux || platform.win) {
            userPlatform = "pc";
          }
          
          return userPlatform;
        }
        </script>
        <script>
          window.onload = function () { nicepayStart()}
        </script>
        </head>
        <body >
        <form name="payForm" method="post" style="visibility:hidden; accept-charset="euc-kr">
          <table>
            <tr>
              <th>PayMethod</th>
              <td><input type="text" name="PayMethod" value="CARD"></td>
            </tr>
            <tr>
              <th>GoodsName</th>
              <td><input type="text" name="GoodsName" value="${'해외여행 제목'}"></td>
            </tr>
            <tr>
              <th>Amt</th>
              <td><input type="text" name="Amt" value="${Data?.amount}"></td>
            </tr>				
            <tr>
              <th>MID</th>
              <td><input type="text" name="MID" value="${process.env.REACT_APP_MID
          }"></td>
            </tr>	
            <tr>
              <th>Moid</th>
              <td><input type="text" name="Moid" value="${inserData ? inserData?.data?.order_no : 0}"></td>
            </tr> 
            <tr>
              <th>BuyerName</th>
              <td><input type="text" name="BuyerName" value="${depositorName}"></td>
            </tr>
            <tr>
              <th>BuyerEmail</th>
              <td><input type="text" name="BuyerEmail" value="${depositorEmail}"></td>
            </tr>		
            <tr>
              <th>BuyerTel</th>
              <td><input type="text" name="BuyerTel" value="${phone}"></td>
            </tr>	 
            <tr>
              <th>ReturnURL [Mobile only]</th>
              <td><input type="text" name="ReturnURL" value="${BASE_URL}/booking/nice-pay2"></td>
            </tr>
            <tr>
              <th>Virtual Account Expiration Date(YYYYMMDD)</th>
              <td><input type="text" name="VbankExpDate" value=""></td>
            </tr>		
            
            <input type="hidden" name="NpLang" value="KO"/> <!-- EN:English, CN:Chinese, KO:Korean -->					
            <input type="hidden" name="GoodsCl" value="1"/> <!-- products(1), contents(0)) -->
            <input type="hidden" name="TransType" value="0"/>	<!-- USE escrow false(0)/true(1) -->
            <input type="hidden" name="CharSet" value="utf-8"/>	<!-- Return CharSet -->
            <input type="hidden" name="ReqReserved" value=""/>	<!-- mall custom field -->
                  
            <!-- DO NOT CHANGE -->
            <input type="hidden" name="EdiDate" value="${ediDate}"/>			<!-- YYYYMMDDHHMISS -->
            <input type="hidden" name="SignData" value="${getSignData(
            ediDate +
            process.env.REACT_APP_MID +
            Data?.amount +
            process.env.REACT_APP_MERCHANT_KEY,
          ).toString()}"/>	<!-- signData -->
          </table>
          <a href="#" class="btn_blue" onClick="nicepayStart();">REQUEST</a>
        </form>
        </body>
        </html>`;
      };

      try {
        const response = await axios({
          method: 'POST',
          headers,
          url: nicepayMobileUrl,
          data: webviewData,
        });
        const html = response.data;
        const $ = Cheerio.load(html);
        const mainForm = $('form[name="mainForm"]');

        setWebviewContents({ html: nicepayParsedHtml(mainForm) });
        setWebViewAppear(prev => !prev);
      } catch (error) {
        console.error(error);
      }
    },
    [nicepaySerializedData],
  );

  const CustomWebview = ({ webviewSource, visible, setVisible }) => {
    const { t } = useTranslation();
    const styles = StyleSheet.create({
      container: {
        position: 'absolute',
        zIndex: 999,
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
      },
      closeButton: {
        position: 'absolute',
        right: 8,
        top: 15,
        padding: 10,
        borderRadius: 20,
        backgroundColor: 'transparent',
      },
    });

    const handleWebviewRequest = event => {
      if (
        event.url.includes('cancelFlag=Y') ||
        event.url.includes('https://web.wafflestay.kr/success')
      ) {
        setIsFinishedTransaction(true); // 거래가 성공 또는 실패로 거래가 끝남
        setVisible(false);
        checkPaymentStatus(orderNoForTransactionChecking); // 웹뷰가 닫힐 때 거래 성사여부 서버에 체크
      } else if (
        event.url.includes('https://web.wafflestay.kr/cancel') ||
        event.url.includes('https://web.wafflestay.kr/fail')
      ) {
        setVisible(false);
      }
      if (
        event.url.startsWith('http://') ||
        event.url.startsWith('https://') ||
        event.url.startsWith('about:blank')
      ) {
        return true;
      }
      if (Platform.OS === 'android') {
        SendIntentAndroid.openAppWithUri(event.url) ||
          SendIntentAndroid.openChromeIntent(event.url)
            .then(isOpened => {
              if (!isOpened) {
                alert(t('common:appLaunchFail'));
              }
            })
            .catch(err => {
              console.error(err);
            });
        return false;
      } else {
        Linking.openURL(event.url).catch(err => {
          console.log(err);
          alert(t('common:appLaunchFail'));
        });
        return false;
      }
    };

    // 거래가 끝났는지 서버에 30초간 요청, 웹뷰가 닫힐 때 실행됨
    const checkPaymentStatus = async orderNoForChecking => {
      try {
        let destination;
        let requestCount = 0;
        const maxRequestCount = 30; // 결제가 끝나면 1초 간격으로 30초간 체크
        //  dispatch(hotelDetailCreators.payRoom({})); // 방 예약 중
        while (requestCount < maxRequestCount) {
          requestCount++;
          const {
            data: {
              data: { pay_state },
            },
          } = await checkPaymentStatusApi(orderNoForChecking);
          if (['PV00', 'PV01', 'PV02'].includes(pay_state)) {
            destination = pay_state === 'PV01' ? 'ReserveOk' : 'ReserveFail';
            break;
          }

          if (pay_state === 'request') {
            await new Promise(resolve => setTimeout(resolve, 5000)); // 1초 간격으로 거래 성사여부 서버에 요청
          }
        }

        if (!destination) {
          const {
            data: {
              data: { pay_state },
            },
          } = await checkPaymentStatusApi({ orderNoForChecking });
          if (['PV00', 'PV01', 'PV02'].includes(pay_state)) {
            destination = pay_state === 'PV01' ? 'ReserveOk' : 'ReserveFail';
          }
        }
        if (destination) {
          if (destination === 'ReserveOk') {
            navigation2.navigate('PayOk', {
              info: {
                pay_method: Data.payment_method,
                name: userDetails.user_name,
                amount: Data?.amount,
                account: ''
              }
            })
          } 
          
        }
        dispatch(hotelDetailCreators.payRoomSuccess({}));
        clearPaymentInfo(destination === 'ReserveOk' ? true : false);
      } catch (e) {
        console.error('error during check payment status', e);
        dispatch(hotelDetailCreators.payRoomFailure({}));
      }
    };

    let paymentWebview = useMemo(
      () =>
        visible ? (
          <SafeAreaView style={styles.container}>
            <SafeAreaInsetsContext.Consumer>
              {insets => (
                <View style={{ flex: 1 }}>
                  <WebView
                    setSupportMultipleWindows={true}
                    style={{ flex: 1 }}
                    source={webviewSource}
                    originWhitelist={['*']}
                    onShouldStartLoadWithRequest={handleWebviewRequest}
                    javaScriptEnabled
                    mixedContentMode={'always'}
                    javaScriptCanOpenWindowsAutomatically
                    thirdPartyCookiesEnabled
                    cacheEnabled
                  />
                  <TouchableOpacity
                    style={styles.closeButton}
                    onPress={() => {
                      setVisible(prev => !prev);
                    }}>
                    <MaterialIcons name="close" size={25} color="#000" />
                  </TouchableOpacity>
                </View>
              )}
            </SafeAreaInsetsContext.Consumer>
          </SafeAreaView>
        ) : (
          <></>
        ),
      [visible],
    );

    return paymentWebview;
  };


  const generateToggleState = (
    array,
    key,
    value
  ) => {
    if (!array) return [];
    const initialValue = {};
    return array.reduce((obj, item) => {
      // @ts-ignore
      return item[key]
        ? {
          ...obj,
          // @ts-ignore
          [item[key].replace(/\s/, "")]: item[key] === "3" ? true : value,
        }
        : obj;
    }, initialValue);
  };

  const itemList = [
    { id: "1", title: t('common:personalDeduction') },
    { id: "2", title: t('common:BusinessSpending') },
    { id: "3", title: t('common:doNotApply') }
  ];
  const [toggleCheckbox, setToggleCheckbox] = useState({});

  const handleToggleState = (item) => {
    setCashReceipts(Number(item.id === "3" ? 0 : item.id));
    setToggleCheckbox({
      // ...toggleCheckbox,
      [item.id]: !toggleCheckbox[item.id],
    });

  };

  useEffect(() => {
    setToggleCheckbox(generateToggleState(itemList, "id", false));
  }, []);

  const CheckboxComponent = ({ item }) => {
    const { id, title } = item;
    return (
      <Checkbox
        disableBuiltInState
        // fillColor="red"
        // iconStyle={{ borderColor: "red" }}
        isChecked={toggleCheckbox[id]}
        key={id}
        onPress={() => handleToggleState({ id, title })}
        // style={{ paddingBottom: 10 }}
        text={title}
        // textStyle={{ textDecorationLine: "none" }}

        fillColor="#2c40ff"
        style={buttonStyles.checkboxWrap}
        iconStyle={buttonStyles.checked}
        innerIconStyle={buttonStyles.checkbox}
        textStyle={buttonStyles.chkekboxLabel}
      />
    );
  };

  const renderItem = ({ item }) => <CheckboxComponent item={item} />;
  return (
    <SafeAreaView style={[layoutStyles.container, layoutStyles.containerBlack]}>
      <StatusBar
        translucent={false}
        backgroundColor={'#000'}
        barStyle={'light-content'}
      />
      <View style={layoutStyles.container}>
        <Header title={t('common:makePayment')} />
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={layoutStyles.pageBottom}>
            <View style={communityStyles.contWrap}>
              <Text style={[communityStyles.title, communityStyles.itemTit]}>
                {t('common:payDetail')}
              </Text>
              <View style={[layoutStyles.flexRowStart]}>
                <FastImage
                  source={{ uri: thumbnailData?.thumbnail_url }}
                  style={reserveDtStyles.infoThumbnail}
                />
                <View style={communityStyles.itemBox}>
                  <Text
                    style={[
                      communityStyles.title,
                      [communityStyles.title, communityStyles.itemTit],
                    ]}>
                    {Data?.title}
                  </Text>
                  <Text style={communityStyles.date}>
                    {cutStringAfterT(Data?.sdate)} ~{' '}
                    {cutStringAfterT(Data?.edate)}
                  </Text>
                  <Text style={communityStyles.txt}>{Data?.detail}</Text>
                  {/* package 여행 결제시 */}
                  {/* <View style={communityStyles.packageTextWrap}>
                    <Text style={communityStyles.tagTxt}>여행기간 : 3박 4일</Text>
                    <Text style={communityStyles.tagTxt}>출발일자 : 2023.03.01</Text>
                  </View> */}
                  <Text style={communityStyles.price}>
                    {NumbersWithCommas(Data?.amount)} {t('common:currency')}
                  </Text>
                </View>
              </View>
            </View>
            {/* Pay */}
            <View style={layoutStyles.detailWrap}>
              {Data.payment_method === 0 ? (
                <>
                  <Text
                    style={[communityStyles.title, communityStyles.itemTit]}>
                    {t('common:paymentMethod')}
                  </Text>
                  <View style={communityStyles.payList}>
                    {payMethod.length &&
                      payMethod?.map(item => {
                        //  loginUser?.accessToken ? (
                        return (
                          <>
                            <TouchableOpacity
                              style={[
                                paymentSelected.includes(item.comm_code)
                                  ? reserveStyles.payIsSelected
                                  : reserveStyles.payItem,
                              ]}
                              onPress={() => handlePayment(item?.comm_code)}>
                              <FastImage
                                source={handlePaymentMethodImages(
                                  item?.comm_code,
                                )}
                                style={reserveStyles.iconPayCard}
                              />
                              <Text
                                style={[
                                  paymentSelected.includes(item.comm_code)
                                    ? reserveStyles.payIsSelectedTxt
                                    : reserveStyles.payTxt,
                                ]}>
                                {item.code_nm}
                              </Text>
                            </TouchableOpacity>
                          </>
                        );
                      })}
                  </View>
                </>
              ) : (
                <View style={formStyles.inputBox}>
                  <Text style={formStyles.comTextLabel}>
                    {t('common:depositAccount')}
                  </Text>
                  <View
                    style={[
                      buttonStyles.dropdownWrap,
                      buttonStyles.dropdownFull2,
                      formStyles.drop,
                    ]}>
                    <Dropdown
                      label={t('common:selectAccount')}
                      data={data}
                      onSelect={setSelectedAccount}
                    />
                  </View>
                </View>
              )}

              <View style={formStyles.inputBox}>
                <Text style={formStyles.comTextLabel}>
                  {Data?.payment_method === 0 ? t('common:name') : t('common:depositorName')}
                </Text>
                <TextInput
                  style={formStyles.comTextInput}
                  placeholder={Data?.payment_method === 0 ? t('common:name') : t('common:depositorName')}
                  value={depositorName}
                  onChangeText={text => setDepositorName(text)}
                />
              </View>
              <View style={formStyles.inputBox}>
                <Text style={formStyles.comTextLabel}>
                  {t('common:emailAddress')}
                </Text>
                <TextInput
                  style={formStyles.comTextInput}
                  placeholder={t('common:emailAddress')}
                  value={depositorEmail}
                  onChangeText={text => setDepositorEmail(text)}
                />
              </View>
              <View style={formStyles.inputBox}>
                <Text style={formStyles.comTextLabel}>
                  {t('common:applyCashReceipt')}
                </Text>
                <View style={[formStyles.inputArea, formStyles.chekboxWarp]}>
                  {/* <Checkbox
                    onPress={() => 
                      {setCheckboxState(!checkboxState);
                        setCashReceipts(cashReceipts === 1 ? 0:1);
                      }}
                    size={18}
                    fillColor="#2c40ff"
                    style={buttonStyles.checkboxWrap}
                    iconStyle={buttonStyles.checked}
                    innerIconStyle={buttonStyles.checkbox}
                    textStyle={buttonStyles.chkekboxLabel}
                    text={t('common:personalDeduction')}
                  />
                  <Checkbox
                    onPress={() => {
                      setCheckboxState(!checkboxState);
                      setCashReceipts(cashReceipts === 2 ? 0:2);
                      setCashReceiptsBool(false);
                    }}
                    size={18}
                    fillColor="#2c40ff"
                    style={buttonStyles.checkboxWrap}
                    iconStyle={buttonStyles.checked}
                    innerIconStyle={buttonStyles.checkbox}
                    textStyle={buttonStyles.chkekboxLabel}
                    text={t('common:BusinessSpending')}
                  />
                  <Checkbox
                    onPress={() => {
                      setCheckboxState(!checkboxState);
                      setCashReceipts(0);
                    }}
                    size={18}
                    fillColor="#2c40ff"
                    isChecked={cashReceiptsBool}
                    style={buttonStyles.checkboxWrap}
                    iconStyle={buttonStyles.checked}
                    innerIconStyle={buttonStyles.checkbox}
                    textStyle={buttonStyles.chkekboxLabel}
                    text={t('common:doNotApply')}
                  /> */}

                  <FlatList
                    data={itemList}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.id}
                    style={{ padding: 2 }}
                    numColumns={2}
                  />
                </View>

                {/*개인정보소득공제 Personal Information Income Deduction*/}
                <View
                  style={[
                    buttonStyles.dropdownWrap,
                    buttonStyles.dropdownFull2,
                    formStyles.drop,
                  ]}>
                  <Dropdown
                    label={t('common:phoneNumber')}
                    data={CashReceiptsData}
                    onSelect={setSelected}
                  />
                </View>
                <TextInput
                  style={[formStyles.comTextInput, formStyles.wrapTextInput]}
                  placeholder={selected?.label}
                  value={phone
                    .replace(/[^0-9]/g, '')
                    .replace(/(\d{3})(\d{1,4})?(\d{1,4})?/, (_, p1, p2, p3) => {
                      let result = '';
                      if (p1) result = `${p1}`;
                      if (p2) result += `-${p2}`;
                      if (p3) result += `-${p3}`;
                      return result;
                    })}
                  onChangeText={text => setPhone(text)}
                  keyboardType="number-pad"
                  returnKeyType="next"
                  // autoFocus
                  maxLength={13}
                />
              </View>

              {/*사업자등록번호 Besiness Nmber*/}
              <View style={formStyles.inputBox}>
                <Text style={formStyles.comTextLabel}>
                  {t('common:BesinessNmber')}
                </Text>
                <TextInput
                  style={[formStyles.comTextInput, formStyles.wrapTextInput]}
                  placeholder={t('common:withoutInput')}
                  value={businessNumber}
                  onChangeText={text => setBusinessNumber(text)}
                  maxLength={13}
                  keyboardType="number-pad"
                  returnKeyType="next"
                // autoFocus
                />
              </View>
            </View>

            {/* final price */}
            <View style={layoutStyles.detailWrap}>
              <Text style={[communityStyles.title, communityStyles.itemTit]}>
                {t('common:finalPayPrice')}
              </Text>
              <View
                style={[layoutStyles.flexRowSpace, communityStyles.priceWrap]}>
                <Text style={reserveDtStyles.infoTxt}>
                  {t('common:paymentPrice')}
                </Text>
                <Text style={reserveDtStyles.infoTxt}>
                  {NumbersWithCommas(Data?.amount)} {t('common:currency')}
                </Text>
              </View>
              <View style={[layoutStyles.flexRowSpace, reserveDtStyles.total2]}>
                <Text style={reserveDtStyles.roomInfoTxt}>
                  {t('common:totalPayPrice')}
                </Text>
                <Text style={[reserveDtStyles.totalPrice2]}>
                  {NumbersWithCommas(Data?.amount)} {t('common:currency')}
                </Text>
              </View>
              <View
                style={[reserveDtStyles.alertBox, communityStyles.textWrap]}>
                <Text style={reserveDtStyles.alertTxtBlue}>
                  {t('common:NotesPayment')}
                </Text>
                <TouchableOpacity onPress={fnOpenModalPay}>
                  <FastImage
                    source={require('../../assets/img/icon_question.png')}
                    style={reserveDtStyles.icoQuestion}
                  />
                </TouchableOpacity>
              </View>
            </View>
            {/* Careful Popup */}
            <ModalComponent
              modalVisible={modalVisiblePay}
              setModalVisible={setModalVisiblePay}>
              <ModalPay setModalVisible={setModalVisiblePay} />
            </ModalComponent>

            {/* Agreement check */}
            <View style={layoutStyles.detailWrap}>
              <Agree
                allCheck={true}
                handleCheckboxClick={index => handleCheckboxClick(index)}
                handleCheckAllClick={handleCheckAllClick}
                checkboxes={checkboxes}
              />
            </View>
          </View>
        </ScrollView>
        <ButtonComponent
          onPress={handlePaymentMethod}
          style={[buttonStyles.bgBlue, buttonStyles.btnBdrNone]}
          title={
            packagePaymentLoading ? (
              <ActivityIndicator size={'small'} color={'#fff'} />
            ) : (
              t('common:makePayment')
            )
          }
          textType={[buttonStyles.fontWhite]}
        />
        <CustomWebview
          webviewSource={webviewSource}
          visible={isWebViewVisible}
          setVisible={setIsWebViewVisible}
        />
      </View>
    </SafeAreaView>
  );
};

export default Pay;
