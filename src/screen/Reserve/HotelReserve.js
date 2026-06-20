/* eslint-disable react-hooks/exhaustive-deps */
import axios from 'axios';
import moment from 'moment';
import qs from 'qs';
import React, {useEffect, useState, useCallback, useRef, useMemo} from 'react';
import {useTranslation} from 'react-i18next';
import {
  ActivityIndicator,
  Alert,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
  Linking,
  Platform,
  FlatList,
  StatusBar,
} from 'react-native';
import SendIntentAndroid from 'react-native-send-intent';
import WebView from 'react-native-webview';
import {useDispatch, useSelector} from 'react-redux';
import buttonStyles from '../../assets/styles/button'; //button style
import formStyles from '../../assets/styles/form'; //form style
import layoutStyles from '../../assets/styles/layout'; //layout style
import reserveStyles from '../../assets/styles/reserve'; //reserve style
import reserveDtStyles from '../../assets/styles/reserveDetail'; //reserve style
import textStyles from '../../assets/styles/text'; //text style
import Agree from '../../components/Inc/AgreeComponent';
import ButtonComponent from '../../components/Inc/ButtonComponent'; //button component
import Header from '../../components/Inc/HeaderComponent'; //header component
import ModalComponent from '../../components/Inc/Modal'; //Modal
import Text from '../../components/Inc/TextComponent'; //text component
import BookHotelLoader from '../../components/skeltonLoaders/bookHotelLoader';
import {hotelDetailCreators} from './HotelDetail/redux/hotelDetail.action';
import ModalPay from './_ModalPay'; //Modal Pay
import ModalReserve from './_ModalReserve'; //Modal Reserve
import ChildrensSection from './components/childrensSection';
import Cheerio from 'react-native-cheerio';
import {loginCreators} from '../Member/Login/redux/login.action';
import FastImage from 'react-native-fast-image';
import {BASE_URL} from '../../config';
import CryptoJS from 'crypto-js';
import format from 'date-format';
import {NumbersWithCommas} from '../../utils/functions';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Icon from 'react-native-vector-icons/Entypo';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {Var} from '../../assets/styles/var';
import PhoneInput from 'react-native-phone-number-input';
import {SafeAreaInsetsContext} from 'react-native-safe-area-context';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import ModalComopnent from '../../components/Inc/Modal';
import {checkPaymentStatusApi} from './HotelDetail/redux/hotelDetail.api';
import NavigationService from '../../navigations/NavigationService';

let checkEng = /[a-zA-Z]/;

// Reservation detail - Planned
const HotelReserve = ({navigation, route}) => {
  const {t, i18n} = useTranslation();
  const selectedLanguageCode = i18n.language;

  const {hotelSearchParams, roomSearched, checkInDat, checkOutDat, rooms} =
    useSelector(state => state?.hotelsList);

  const {payMethod, bookHotel, hotelRoomsInfo, hotelDetail} = useSelector(
    state => state?.hotelDetail,
  );
  // hotelPaymentLoding variable determines whether to load the pay button, but we don't use ResumeBooking, which changes hotelPaymentLoding, so we change it to payRoomLoading.
  const {bookHotelLoading, payRoomLoading} = useSelector(
    state => state?.loadingStates,
  );
  const refundable = bookHotel?.refund_condition?.refundable;
  const {user, loginUser, userDetails} = useSelector(state => state.user);
  const [paymentSelected, setPaymentSelected] = useState([]);
  const phoneInputs = useRef(null);
  let countryNo = phoneInputs.current?.state?.code;
  const [modalVisiblePay, setModalVisiblePay] = useState(false);
  const [discountAmount, setDiscountAmount] = useState(0);

  const [modalVisibleReserve, setModalVisibleReserve] = useState(false);
  const [modalVisibleInputs, setModalVisibleInputs] = useState(false);
  const [checkboxes, setCheckboxes] = useState({
    isCheckedAll: false,
    isCheckedOne: false,
    isCheckedTwo: false,
    isCheckedThree: false,
  });

  const {order_no, goods_name, resv_email, pay_tg_amount, pay_info_received} =
    useSelector(state => state.hotelDetail);

  const orderNoForTransactionChecking = useMemo(
    () => (order_no.length !== 0 ? order_no : ''),
    [order_no],
  );

  const webviewDefaultSource = {uri: 'about:blank'};
  const [webviewSource, setWebviewSource] = useState(webviewDefaultSource);
  const [isWebViewVisible, setIsWebViewVisible] = useState(false);

  const [customerInfo, setCustomerInfo] = useState({
    id: 1,
    country_no: '',
    email_addr: '',
    phone_no: '',
  });
  const [roomsPersons, setRoomsPersons] = useState([
    {
      id: 0,
      family_name: userDetails?.last_name ? userDetails?.last_name : '',
      name: userDetails.first_name ? userDetails.first_name : '',
      smoking: [
        {id: 0, value: 'No smoking', status: true},
        {id: 1, value: 'Smoking', status: false},
      ],
    },
  ]);
  const [isCancelPayModalVisible, setIsCancelPayModalVisible] = useState(false);
  const [isFinishedTransaction, setIsFinishedTransaction] = useState(false);

  // 화면을 떠나거나, 웹뷰를 닫거나, 거래를 마쳤을 때 거래 웹뷰를 위한 Redux store의 값 clear
  const clearPaymentInfo = useCallback(
    (transactionStatus = false) => {
      setIsFinishedTransaction(transactionStatus);
      dispatch(hotelDetailCreators.setOrderNo(''));
      dispatch(hotelDetailCreators.setGoodsName(''));
      dispatch(hotelDetailCreators.setResvEmail(''));
      dispatch(hotelDetailCreators.setPayTgAmount(0));
      dispatch(hotelDetailCreators.setPayInfoReceived(false));
    },
    [isFinishedTransaction],
  );

  // 거래가 끝났는지 서버에 30초간 요청, 웹뷰가 닫힐 때 실행됨
  const checkPaymentStatus = async orderNoForChecking => {
    try {
      let destination;
      let requestCount = 0;
      const maxRequestCount = 30; // 결제가 끝나면 1초 간격으로 30초간 체크
      dispatch(hotelDetailCreators.payRoom({})); // 방 예약 중
      while (requestCount < maxRequestCount) {
        requestCount++;
        const {
          data: {
            data: {pay_status},
          },
        } = await checkPaymentStatusApi(orderNoForChecking);
        if (['success', 'fail'].includes(pay_status)) {
          destination = pay_status === 'success' ? 'ReserveOk' : 'ReserveFail';
          break;
        }

        if (pay_status === 'request') {
          await new Promise(resolve => setTimeout(resolve, 1000)); // 1초 간격으로 거래 성사여부 서버에 요청
        }
      }

      if (!destination) {
        const {
          data: {
            data: {pay_status},
          },
        } = await checkPaymentStatusApi({orderNoForChecking});
        if (['success', 'fail'].includes(pay_status)) {
          destination = pay_status === 'success' ? 'ReserveOk' : 'ReserveFail';
        }
      }
      if (destination) {
        NavigationService.navigate(destination);
      }
      dispatch(hotelDetailCreators.payRoomSuccess({}));
      clearPaymentInfo(destination === 'ReserveOk' ? true : false);
    } catch (e) {
      console.error('error during check payment status', e);
      dispatch(hotelDetailCreators.payRoomFailure({}));
    }
  };

  // 거래가 취소됐을 때 거래 취소 팝업 출력
  const showPaymentCancelModal = () => {
    if (pay_info_received && !isFinishedTransaction) {
      setIsCancelPayModalVisible(prev => !prev);
      dispatch(hotelDetailCreators.payRoomFailure({}));
    }
  };

  // 웹뷰가 닫히면 거래값 clear후 거래 취소 팝업 출력
  const handleWebViewClose = () => {
    if (!isWebViewVisible) {
      clearPaymentInfo();
      showPaymentCancelModal();
    }
  };

  useEffect(() => {
    handleWebViewClose();
  }, [isWebViewVisible]);

  const getSignData = str => {
    var encrypted = CryptoJS.SHA256(str);
    return encrypted;
  };

  const ediDate = format.asString('yyyyMMddhhmmss', new Date());

  let nicepayData = {
    GoodsName: goods_name, // 서버에서 받기, goods_name
    Amt: pay_tg_amount, // 서버에서 받기, pay_tg_amount
    MID: process.env.REACT_APP_MID, // 클라이언트에 상수로 선언, 나이스페이 사업자 등록 시 발급
    EdiDate: ediDate,
    Moid: order_no, // 서버에서 받기, booking_no
    BuyerName: roomsPersons[0].family_name + roomsPersons[0].name,
    BuyerTel: customerInfo.phone_no,
    BuyerEmail: resv_email, // 서버에서 받기, resv_email
    SignData: getSignData(
      ediDate +
        process.env.REACT_APP_MID +
        pay_tg_amount +
        process.env.REACT_APP_MERCHANT_KEY,
    ).toString(),
    ReturnURL: `${BASE_URL}/booking/nice-pay`,
  };

  let nicepaySerializedData = qs.stringify(nicepayData);

  const CustomWebview = ({webviewSource, visible, setVisible}) => {
    const {t} = useTranslation();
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

    let paymentWebview = useMemo(
      () =>
        visible ? (
          <SafeAreaView style={styles.container}>
            <SafeAreaInsetsContext.Consumer>
              {insets => (
                <View style={{flex: 1}}>
                  <WebView
                    setSupportMultipleWindows={true}
                    style={{flex: 1}}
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

  useEffect(() => {
    loginUser?.accessToken ? dispatch(loginCreators.userInfo()) : null;
  }, [loginUser]);
  useEffect(() => {
    setRoomsPersons([
      {
        id: 0,
        family_name: '',
        name: '',
        smoking: [
          {value: 'No smoking', status: true},
          {value: 'Smoking', status: false},
        ],
      },
    ]);
    setCustomerInfo({
      email_addr: userDetails?.user_email ? userDetails?.user_email : '',
      phone_no: userDetails?.user_mobile ? userDetails?.user_mobile : '',
    });
  }, [userDetails]);

  const headers = {
    'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8',
    'Accept-Charset': 'utf-8',
  };

  const requestKakaopay = async (setWebviewContents, setWebViewAppear) => {
    const kakaopayReadyUrl = `${BASE_URL}/booking/kakao-pay-ready`;
    const paymentUserId = user.toString();
    const paymentOrderId = order_no.toString();

    const paymentData = {
      cid: process.env.REACT_APP_KAKAO_CID, // 카카오페이 비즈 등록 시 발급
      partner_order_id: paymentOrderId, // 주문번호, 서버에서 받기
      partner_user_id: paymentUserId, // 회원번호, 서버에서 받기
      item_name: goods_name, // 상품명, 서버에서 받기
      quantity: 1, // 수량
      total_amount: pay_tg_amount, // 가격, 서버에서 받기
      tax_free_amount: 0,
      approval_url: `${BASE_URL}/booking/kakao-pay-approve?paymentUserId=${paymentUserId}&paymentOrderId=${paymentOrderId}`,
      cancel_url: 'https://web.wafflestay.kr/cancel', // 취소 페이지로 바꿀 것
      fail_url: 'https://web.wafflestay.kr/fail', // 실패 페이지로 바꿀 것
    };

    const kakaopayReadyData = {
      method: 'POST',
      headers,
      url: kakaopayReadyUrl,
      data: paymentData,
    };
    try {
      const response = await axios(kakaopayReadyData);
      const {url} = response.data.data;

      setWebviewContents({uri: url});
      setWebViewAppear(prev => !prev);
    } catch (e) {
      console.error(`error during kakaopay ready api ${e}`);
    }
  };

  const requestNicepay = useCallback(
    async (webviewData, setWebviewContents, setWebViewAppear) => {
      const nicepayMobileUrl = 'https://web.nicepay.co.kr/v3/v3Payment.jsp';

      // 기존에 쓰던 웹뷰 html, 인코딩 문제로 현재는 미사용
      // const nicepayParsedHtml = form => {
      //   return `<!DOCTYPE html>
      //   <html>

      //   <head>
      //     <title>NICE PG :: NICEPAY</title>
      //     <meta http-equiv="Content-Type" content="text/html; charset=euc-kr;" />
      //     <meta name="viewport"
      //       content="width=device-width, initial-scale=1.0, minimum-scale=1.0, maximum-scale=1.0, user-scalable=yes, target-densitydpi=medium-dpi" />
      //     <script type="text/javascript">
      //       function init(){
      //       var f = document.mainForm;
      //         f.method = "post";
      //         f.action = "https://web.nicepay.co.kr/v3/smart/payment.jsp";
      //         f.submit();
      //     }
      //     </script>
      //   </head>

      //   <body onload='init();'>
      //    ${form}
      //   </body>

      //   </html>`;
      // };

      const nicepayParsedHtml = form => {
        return `<!DOCTYPE html>
        <html>
        <head>
        <title>NICEPAY PAY REQUEST(UTF-8)</title>
        <meta charset="utf-8">
        <style>
          html,body {height: 100%;}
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
              <td><input type="text" name="GoodsName" value="${goods_name}"></td>
            </tr>
            <tr>
              <th>Amt</th>
              <td><input type="text" name="Amt" value="${pay_tg_amount}"></td>
            </tr>				
            <tr>
              <th>MID</th>
              <td><input type="text" name="MID" value="${
                process.env.REACT_APP_MID
              }"></td>
            </tr>	
            <tr>
              <th>Moid</th>
              <td><input type="text" name="Moid" value="${order_no}"></td>
            </tr> 
            <tr>
              <th>BuyerName</th>
              <td><input type="text" name="BuyerName" value="${
                roomsPersons[0].family_name + roomsPersons[0].name
              }"></td>
            </tr>
            <tr>
              <th>BuyerEmail</th>
              <td><input type="text" name="BuyerEmail" value="${resv_email}"></td>
            </tr>		
            <tr>
              <th>BuyerTel</th>
              <td><input type="text" name="BuyerTel" value="${
                customerInfo.phone_no
              }"></td>
            </tr>	 
            <tr>
              <th>ReturnURL [Mobile only]</th>
              <td><input type="text" name="ReturnURL" value="${BASE_URL}/booking/nice-pay"></td>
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
                pay_tg_amount +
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

        setWebviewContents({html: nicepayParsedHtml(mainForm)});
        setWebViewAppear(prev => !prev);
      } catch (error) {
        console.error(error);
      }
    },
    [nicepaySerializedData],
  );

  const repeatArray = (array, times) => {
    const repeatedArray = [];

    for (let i = 0; i < times; i++) {
      array.forEach(object => {
        const newObject = {...object, id: object.id + i + 1};
        repeatedArray.push(newObject);
      });
    }

    return repeatedArray;
  };
  const [personsRoomInfo, setPersonsRoomInfo] = useState(
    repeatArray(roomsPersons, roomSearched?.length),
  );
  const updateDataById = ({id, empty}) => {
    setPersonsRoomInfo(prevData =>
      prevData.map(item =>
        item.id === id
          ? {
              ...item,
              family_name: empty
                ? ''
                : removeDotsFromString(userDetails?.last_name),
              name: empty ? '' : removeDotsFromString(userDetails?.first_name),
            }
          : item,
      ),
    );
  };
  function getEmptyValuesIndex(array) {
    const emptyIndexes = [];
    for (let i = 0; i < array.length; i++) {
      const object = array[i];

      if (
        object.email_addr === '' ||
        object.first_name === '' ||
        object.last_name === '' ||
        object.phone_no === ''
      ) {
        emptyIndexes.push(i);
      }
    }

    return emptyIndexes;
  }

  function EnglishCheck(array) {
    const emptyIndexes = [];
    for (let i = 0; i < array.length; i++) {
      const object = array[i];
      if (
        !checkEng.test(object.first_name) ||
        !checkEng.test(object.last_name)
      ) {
        emptyIndexes.push(i);
      }
    }

    return emptyIndexes;
  }
  const fnOpenModal = () => {
    if (!modalVisibleInputs) {
      setModalVisibleInputs(true);
    } else {
      setModalVisibleInputs(false);
    }
  };

  const updateLastNameById = ({setArray, array, id, value, key}) => {
    setArray(
      array.map(person => {
        if (person.id === id) {
          return key === 'family_name'
            ? {...person, family_name: value}
            : key === 'name'
            ? {...person, name: value}
            : null;
        }
        return person;
      }),
    );
  };
  const updateCustomerById = ({setObj, obj, id, value, key}) => {
    setObj(
      key === 'email_addr'
        ? {...obj, email_addr: value}
        : key === 'phone_no'
        ? {...obj, phone_no: value}
        : null,
    );
  };

  const updateSmokingStatusById = ({
    setArray,
    array,
    id,
    smokingValue,
    newStatus,
  }) => {
    console.log('newStatus :', newStatus);
    setArray(
      array.map(person => {
        if (person?.id === id) {
          const updatedSmoking = person.smoking.map(item => {
            console.log('person?.id :', person?.id, 'id :', id);
            console.log('item :', item.value);
            console.log('smokingValue :', smokingValue);
            if (item.value === smokingValue) {
              return {...item, status: true};
            }
            return {...item, status: false};
          });
          return {...person, smoking: updatedSmoking};
        }
        return person;
      }),
    );
  };

  const dispatch = useDispatch();
  let item = route?.params?.title;
  useEffect(() => {
    dispatch(
      hotelDetailCreators.payMethod({
        per_page: 0,
        curr_page: 1,
        code_type: 'PAY_METHOD',
        lang: selectedLanguageCode,
      }),
    );

    dispatch(
      hotelDetailCreators.bookHotel({
        lang: selectedLanguageCode,
        api_body: {
          hotel_id: item?.hotel?.hotel_id,
          room_id: item?.roomData?.room_id
            ? item?.roomData?.room_id
            : item?.roomData,
          rate_id: item?.dataParams?.rate_id,
          bed_group_id: item?.dataParams?.bed_group_id,
          check_in: hotelRoomsInfo?.check_in,
          check_out: hotelRoomsInfo?.check_out,
          occupancy: hotelRoomsInfo?.occupancy,
          token: item?.dataParams?.token,
          available_token: item?.dataParams?.available_token,
        },
      }),
    );
    return () => {
      dispatch(hotelDetailCreators.payRoomFailure());
      clearPaymentInfo();
    };
  }, []);

  const fnOpenModalPay = () => {
    setModalVisiblePay(!modalVisiblePay);
  };
  const fnOpenModalReserve = () => {
    setModalVisibleReserve(true);
  };

  const handlePayment = payment_code => {
    if (paymentSelected.includes(payment_code)) {
      setPaymentSelected(paymentSelected.filter(fill => fill !== payment_code));
    } else {
      setPaymentSelected([payment_code]);
    }
  };

  function checkSmokingStatus(smokingArray) {
    for (let i = 0; i < smokingArray.length; i++) {
      if (smokingArray[i].status === true) {
        return true;
      }
    }
    return false;
  }

  const removeDotsFromString = inputString => {
    return inputString.replace(/\./g, '');
  };

  function transformArray(array) {
    const transformedArray = [];

    for (const object of array) {
      const transformedObject = {
        email_addr: customerInfo?.email_addr,
        family_name: object.family_name,
        given_name: object.name,
        smoking: checkSmokingStatus(object?.smoking),
        add_req: null,
      };

      transformedArray.push(transformedObject);
    }

    return transformedArray;
  }

  const handleCheckAllClick = () => {
    const {isCheckedAll} = checkboxes;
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

  useEffect(() => {
    if (
      pay_info_received &&
      order_no &&
      goods_name &&
      resv_email &&
      pay_tg_amount
    ) {
      switch (paymentSelected[0]) {
        case 'card':
          requestNicepay(
            nicepaySerializedData,
            setWebviewSource,
            setIsWebViewVisible,
          );
          break;
        case 'kakao':
          requestKakaopay(setWebviewSource, setIsWebViewVisible);
          break;
        default:
          break;
      }
    }
  }, [pay_info_received]);

  const {latitude, longitude, point_type, add_conditions, ...roomsConditions} =
    hotelSearchParams;
  const handlePaymentMethod = () => {
    if (isEmpty(customerInfo?.phone_no)) {
      Alert.alert(
        ' ',
        t('common:enterYourMobilePhoneNo'),
        [
          {
            text: 'ok',
            onPress: () => {},
            style: 'cancel',
          },
        ],
        {
          cancelable: false,
        },
      );
      return false;
    } else if (!isValidEmail(customerInfo?.email_addr)) {
      Alert.alert(
        ' ',
        t('common:enterYourEmail'),
        [
          {
            text: 'ok',
            onPress: () => {},
            style: 'cancel',
          },
        ],
        {
          cancelable: false,
        },
      );
      return false;
    } else if (!isValidAlphabet(personsRoomInfo[0]?.family_name)) {
      Alert.alert(
        ' ',
        t('common:familyNameNoEn'),
        [
          {
            text: 'ok',
            onPress: () => {},
            style: 'cancel',
          },
        ],
        {
          cancelable: false,
        },
      );
      return false;
    } else if (!isValidAlphabet(personsRoomInfo[0]?.name)) {
      Alert.alert(
        ' ',
        t('common:nameNoEn'),
        [
          {
            text: 'ok',
            onPress: () => {},
            style: 'cancel',
          },
        ],
        {
          cancelable: false,
        },
      );
      return false;
    } else if (
      !personsRoomInfo[0]?.smoking[0]?.status &&
      !personsRoomInfo[0]?.smoking[1]?.status
    ) {
      Alert.alert(
        ' ',
        t('common:requiredSmoking'),
        [
          {
            text: 'ok',
            onPress: () => {},
            style: 'cancel',
          },
        ],
        {
          cancelable: false,
        },
      );
      return false;
    } else if (paymentSelected.length === 0) {
      Alert.alert(
        ' ',
        t('common:requiredPayMethod'),
        [
          {
            text: 'ok',
            onPress: () => {},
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
            onPress: () => {},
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
            onPress: () => {},
            style: 'cancel',
          },
        ],
        {
          cancelable: false,
        },
      );
    } else if (getEmptyValuesIndex(personsRoomInfo).length !== 0) {
      Alert.alert(
        ' ',
        t('common:requiredRoomInfo'),
        [
          {
            text: 'ok',
            onPress: () => {},
            style: 'cancel',
          },
        ],
        {
          cancelable: false,
        },
      );
    } else if (EnglishCheck(personsRoomInfo).length !== 0) {
      Alert.alert(
        t('common:EnInputTitle'),
        t('common:EnInputContent'),
        [
          {
            text: t('common:Confirm'),
            onPress: () => {},
            style: t('common:Cancel'),
          },
        ],
        {
          cancelable: false,
        },
      );
    } else if (payRoomLoading) {
      Alert.alert(
        'Alert',
        '예약이 진행중입니다.',
        [
          {
            text: 'ok',
            onPress: () => {},
            style: 'cancel',
          },
        ],
        {
          cancelable: false,
        },
      );
    } else {
      if (
        isEmpty(item?.hotel?.hotel_id) ||
        isEmpty(item?.roomData?.room_id) ||
        isEmpty(item?.dataParams?.rate_id) ||
        isEmpty(item?.roomData?.rates[0]?.bed_groups[0]?.id) ||
        isEmpty(bookHotel?.token) ||
        isEmpty(bookHotel?.price_token) ||
        isEmpty(paymentSelected[0]) ||
        isEmpty(personsRoomInfo[0]?.family_name) ||
        isEmpty(personsRoomInfo[0]?.name) ||
        isEmpty(transformArray(personsRoomInfo))
      ) {
        Alert.alert(
          ' ',
          t('common:nameNoEnrequiredData'),
          [
            {
              text: 'ok',
              onPress: () => {},
              style: 'cancel',
            },
          ],
          {
            cancelable: false,
          },
        );
        return false;
      }
      dispatch(hotelDetailCreators.payRoom({}));
      dispatch(
        //API: /booking/hold
        hotelDetailCreators.holdBooking({
          lang: selectedLanguageCode,
          api_body: {
            hotel_id: item?.hotel?.hotel_id,
            room_id: item?.roomData?.room_id,
            rate_id: item?.dataParams?.rate_id,
            bed_groups_id: item?.roomData?.rates[0]?.bed_groups[0]?.id,
            token: bookHotel?.token,
            price_token: bookHotel?.price_token,
            check_in: checkInDat,
            check_out: checkOutDat,
            occupancy: rooms,
            pay_method: paymentSelected[0],
            customer_info: {
              country_no: countryNo,
              phone_no: customerInfo?.phone_no,
              email_addr: customerInfo?.email_addr,
            },
            room_persons: transformArray(personsRoomInfo),
          },
        }),
      );
    }
  };

  function isValidAlphabet(str) {
    const regex = /^[a-z|A-Z]+$/;
    return regex.test(str);
  }

  function isValidEmail(email) {
    var pattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return pattern.test(email);
  }

  const handlePaymentMethodImages = item => {
    switch (item) {
      case 'card':
        return require('../../assets/img/icon_pay_card.png');
      case 'ticket':
        return require('../../assets/img/icon_pay_coupon.png');
      case 'wafl':
        return require('../../assets/img/icon_pay_wafl.png');
      case 'kakao':
        return require('../../assets/img/icon_pay_kakao.png');
      case 'naver':
        return require('../../assets/img/icon_pay_naver.png');
      default:
        return null;
    }
  };

  const isEmpty = value => {
    if (
      value == '' ||
      value == null ||
      value == undefined ||
      (value != null && typeof value === 'object' && !Object.keys(value).length)
    ) {
      return true;
    } else {
      return false;
    }
  };

  const renderItem = ({item, index}) => {
    return (
      <>
        <View style={[reserveDtStyles.sectionBorderWrap]}>
          <View style={[reserveDtStyles.infoBox]}>
            <Text style={reserveDtStyles.infoTit}>
              {t('common:bookInfo')} : {bookHotel?.room_name}
            </Text>
          </View>
          <Text style={reserveDtStyles.infoTit}>
            {t('common:room')} {index + 1}
          </Text>
          <>
            <TouchableOpacity
              style={{
                width: 150,
                height: 30,
                flexDirection: 'row',
                alignItems: 'center',
                borderWidth: 1,
              }}
              onPress={fnOpenModal}>
              <View style={{width: 100, alignItems: 'center'}}>
                <Text>
                  {item?.name === '' ? t('common:directInput') : item?.name}
                </Text>
              </View>
              <View style={{width: 50, alignItems: 'center'}}>
                <Ionicons name={'chevron-down'} size={22} color={'#000'} />
              </View>
            </TouchableOpacity>
            {modalVisibleInputs && (
              <View
                style={{
                  Width: 90,
                  borderRadius: 10,
                }}
                modalVisible={modalVisibleInputs}
                setModalVisible={setModalVisibleInputs}>
                <>
                  <TouchableOpacity
                    onPress={() => {
                      setModalVisibleInputs(false);
                    }}
                    style={{
                      marginBottom: 8,
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      backgroundColor: '#fff',
                      elevation: 7,
                      width: 150,
                      height: 50,
                    }}>
                    <View>
                      {loginUser?.accessToken ? (
                        <TouchableOpacity
                          onPress={() => {
                            {
                              loginUser?.accessToken
                                ? (updateDataById({id: item?.id, empty: false}),
                                  setModalVisibleInputs(false))
                                : console.log('hey');
                            }
                          }}
                          style={{
                            // width: 150,
                            height: 20,
                            marginTop: 5,
                            backgroundColor: '#f8f8f8',
                          }}>
                          <Text
                            style={{
                              color: '#000',
                              fontSize: 15,
                              textAlign: 'center',
                            }}>
                            {loginUser?.accessToken
                              ? userDetails?.first_name
                              : 'Customer name'}
                          </Text>
                        </TouchableOpacity>
                      ) : null}
                      <TouchableOpacity
                        onPress={() => {
                          updateDataById({id: item?.id, empty: true}),
                            setModalVisibleInputs(false);
                        }}
                        style={{
                          width: 150,
                          height: 20,
                          marginTop: 5,
                          backgroundColor: '#f8f8f8',
                        }}>
                        <Text
                          style={{
                            color: '#000',
                            fontSize: 15,
                            textAlign: 'center',
                          }}>
                          {t('common:directInput')}
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </TouchableOpacity>
                </>
              </View>
            )}
          </>

          <View style={formStyles.inputBox}>
            <Text style={formStyles.comTextLabel}>
              {t('common:familyName')} ({t('common:onlyEnglish')})
            </Text>
            <TextInput
              value={item?.family_name}
              onChangeText={value =>
                updateLastNameById({
                  setArray: setPersonsRoomInfo,
                  array: personsRoomInfo,
                  id: item?.id,
                  value: value,
                  key: 'family_name',
                })
              }
              autoCapitalize="none"
              style={[formStyles.comTextInput]}
            />
          </View>
          <View style={formStyles.inputBox}>
            <Text style={formStyles.comTextLabel}>
              {t('common:name')} ({t('common:onlyEnglish')})
            </Text>
            <TextInput
              value={item?.name}
              onChangeText={value =>
                updateLastNameById({
                  setArray: setPersonsRoomInfo,
                  array: personsRoomInfo,
                  id: item?.id,
                  value: value,
                  key: 'name',
                })
              }
              autoCapitalize="none"
              style={[formStyles.comTextInput]}
            />
          </View>
          <View style={formStyles.inputBox}>
            <Text style={formStyles.comTextLabel}>
              {t('common:quiteSmokingRequest')}
            </Text>
            <View style={{flexDirection: 'row', marginLeft: 5}}>
              {personsRoomInfo[index]?.smoking.map(smok => {
                return (
                  <View style={layoutStyles.smokingView}>
                    <TouchableOpacity
                      style={layoutStyles.smokingTouchable}
                      onPress={() =>
                        updateSmokingStatusById({
                          setArray: setPersonsRoomInfo,
                          array: personsRoomInfo,
                          id: personsRoomInfo[index]?.id,
                          smokingValue: smok?.value,
                          newStatus: !smok?.status,
                        })
                      }>
                      <Ionicons
                        name={
                          smok?.status ? 'radio-button-on' : 'radio-button-off'
                        }
                        size={25}
                        color={'blue'}
                      />
                      <Text style={textStyles.smokingString}>
                        {smok?.value}
                      </Text>
                    </TouchableOpacity>
                  </View>
                );
              })}
            </View>
          </View>
        </View>
      </>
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
        <Header title={t('common:bookHotel')} />
        {bookHotelLoading ? (
          <BookHotelLoader />
        ) : (
          <ScrollView showsVerticalScrollIndicator={false}>
            <>
              {/* hotel info */}
              <View style={[reserveDtStyles.sectionBorderWrapTop]}>
                {bookHotel?.refund_condition?.refundable ? (
                  <View style={reserveDtStyles.reserveNoticeBox}>
                    <View
                      style={[
                        reserveDtStyles.alertBox,
                        reserveDtStyles.noticeTit,
                      ]}>
                      <FastImage
                        source={require('../../assets/img/icon_notice.png')}
                        style={reserveDtStyles.noticeIcon}
                      />
                      <Text style={reserveDtStyles.noticeTitTxt}>
                        {t('common:pleaseCheckReserve')}
                      </Text>
                    </View>
                    <Text style={reserveDtStyles.noticeBoldTxt}>
                      {t('common:freeRefund')} :{' '}
                      <Text style={reserveDtStyles.noticeDateTxt}>
                        {bookHotel?.refund_condition?.free_refund}
                      </Text>
                    </Text>
                    <Text style={reserveDtStyles.noticeTxt}>
                      {t('common:changeTravelPlans')}
                    </Text>
                  </View>
                ) : null}
                <View>
                  <Text style={reserveDtStyles.reserveDate}>
                    {bookHotel?.check_in} ~ {bookHotel?.check_out}
                  </Text>
                  <Text style={reserveDtStyles.reserveTit}>
                    {bookHotel?.hotel_name}
                  </Text>
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    marginBottom: 10,
                    marginTop: 5,
                  }}>
                  <View style={reserveStyles.detailTopInfo}>
                    <Text
                      style={[
                        reserveStyles.blue,
                        {
                          fontSize: 13,
                          lineHeight: 20,
                          letterSpacing: 0,
                        },
                      ]}>
                      {hotelDetail?.hotel_asse}
                    </Text>
                    <Text
                      style={{
                        fontSize: 13,
                        lineHeight: 20,
                        letterSpacing: 0,
                        color: '#333333',
                      }}>
                      / 5.0 –
                    </Text>
                    <Text
                      style={[
                        reserveStyles.checkTxtBold,
                        {
                          fontSize: 13,
                          lineHeight: 20,
                          letterSpacing: 0,
                          color: '#333333',
                        },
                      ]}>
                      {hotelDetail?.hotel_asse_text}
                    </Text>
                  </View>
                  <Text
                    style={[
                      reserveStyles.checkTxtBold,
                      {marginLeft: 10},
                      {
                        fontSize: 13,
                        lineHeight: 20,
                        letterSpacing: 0,
                        color: '#333333',
                      },
                    ]}>
                    ({hotelDetail?.hotel_review_cnt} {t('common:Review')})
                  </Text>
                </View>

                <View style={[reserveDtStyles.infoBox]}>
                  <FastImage
                    source={{uri: bookHotel?.room_image}}
                    style={reserveDtStyles.infoThumbnail}
                    resizeMode="cover"
                  />
                  <View style={reserveDtStyles.infos}>
                    <Text style={reserveDtStyles.roomTit}>
                      {bookHotel?.room_name}
                    </Text>
                    <Text style={reserveDtStyles.topInfoTxt}>
                      {bookHotel?.bed}
                    </Text>
                    <View style={reserveStyles.alertWrap}>
                      {!refundable && (
                        <>
                          <Text style={textStyles.alertRed}>
                            {t('common:refundNotPossible')}
                          </Text>
                          <TouchableOpacity
                            onPress={() =>
                              Alert.alert(
                                t('common:refundNotPossible'),
                                t('common:refundAlert'),
                                [
                                  {
                                    text: 'ok',
                                    onPress: () => {},
                                    style: 'cancel',
                                  },
                                ],
                                {
                                  cancelable: false,
                                },
                              )
                            }>
                            <AntDesign
                              name="exclamationcircleo"
                              color={Var.red}
                              size={13}
                              style={{marginLeft: 3}}
                            />
                          </TouchableOpacity>
                        </>
                      )}
                    </View>
                    <Text
                      style={[
                        reserveDtStyles.topInfoTxt,
                        reserveDtStyles.txtBtS,
                      ]}>
                      {t('common:checkIn')}
                    </Text>
                    <Text style={reserveDtStyles.topInfoTxt}>
                      {bookHotel?.check_in}
                    </Text>
                    <Text
                      style={[
                        reserveDtStyles.topInfoTxt,
                        reserveDtStyles.txtBtS,
                      ]}>
                      {t('common:checkOut')}
                    </Text>
                    <Text style={reserveDtStyles.topInfoTxt}>
                      {bookHotel?.check_out}
                    </Text>
                  </View>
                </View>
              </View>
              {/* room info */}
              <View style={[reserveDtStyles.sectionBorderWrap]}>
                <View style={[reserveDtStyles.infoBox]}>
                  <Text style={reserveDtStyles.infoTit}>
                    {t('common:roomInfo')}
                  </Text>
                </View>
                <View style={[reserveDtStyles.infoBox]}>
                  <Text style={reserveDtStyles.infoTxt}>
                    {t('common:guestRoom')}
                  </Text>
                  <Text style={reserveDtStyles.infoTxt}>
                    {rooms ? rooms.length : 0} {t('common:roomCount')}
                  </Text>
                </View>
                <View style={{flexDirection: 'row'}}>
                  <Text
                    style={[
                      {
                        width: '30%',
                        fontSize: 13,
                        lineHeight: 17,
                        letterSpacing: -0.6,
                      },
                    ]}>
                    {t('common:numberOfPeople')}
                  </Text>
                  <View
                    style={{
                      width: '70%',
                      alignItems: 'flex-end',
                    }}>
                    <View>
                      <Text>
                        {t('common:adult')}{' '}
                        {rooms
                          ? rooms?.reduce((acc, curr) => acc + curr.adult, 0)
                          : 0}{' '}
                      </Text>
                    </View>
                    <View>
                      <Text
                        style={{
                          fontSize: 13,
                        }}>
                        {/* {ChildrensSection(rooms)} */}
                        <ChildrensSection rooms={rooms} />
                      </Text>
                    </View>
                  </View>
                </View>
                <View style={reserveDtStyles.total2} />
                {/* price info */}
                <View style={[reserveDtStyles.infoBox]}>
                  <Text style={reserveDtStyles.infoTit}>
                    {t('common:rateDetail')}
                  </Text>
                </View>
                {bookHotel?.occupancy_pricing?.map(item => {
                  return (
                    <>
                      <View style={[reserveDtStyles.infoBox]}>
                        <Text style={reserveDtStyles.infoTxt}>
                          {item?.type === 'tax_and_service_fee' ? (
                            <>
                              {t('common:texFee')}
                              <TouchableOpacity
                                onPress={() =>
                                  Alert.alert(
                                    t('common:alert'),
                                    t('common:taxThatWaffleStayPays'),
                                  )
                                }>
                                <AntDesign
                                  name="exclamationcircleo"
                                  color={Var.black}
                                  size={15}
                                  style={{marginLeft: 6}}
                                />
                              </TouchableOpacity>
                            </>
                          ) : item?.type === 'base_rate' ? (
                            t('common:roomFare')
                          ) : null}
                        </Text>
                        <Text style={reserveDtStyles.infoTxt}>
                          {item?.type === 'tax_and_service_fee' ? (
                            <>
                              {NumbersWithCommas(item?.value)} {item?.currency}
                            </>
                          ) : item?.type === 'base_rate' ? (
                            <>
                              {NumbersWithCommas(item?.value)} {item?.currency}
                            </>
                          ) : null}
                        </Text>
                      </View>
                      {item?.type === 'total_rate' ? (
                        <View
                          style={[
                            reserveDtStyles.infoBox,
                            reserveDtStyles.total2,
                          ]}>
                          <Text style={reserveDtStyles.roomInfoTxt}>
                            {t('common:totalPrice')}
                          </Text>
                          <Text style={[reserveDtStyles.totalPrice2]}>
                            {NumbersWithCommas(item?.value)}{' '}
                            <Text style={[reserveDtStyles.totalWon]}>
                              {item?.currency}
                            </Text>
                          </Text>
                        </View>
                      ) : null}
                    </>
                  );
                })}
              </View>
              {/* Customer info */}
              <View style={[reserveDtStyles.sectionBorderWrap]}>
                <View style={[reserveDtStyles.infoBox]}>
                  <Text style={reserveDtStyles.infoTit}>
                    {t('common:customerInfo')}
                  </Text>
                </View>
                <View style={formStyles.inputBox}>
                  <Text style={formStyles.comTextLabel}>
                    {t('common:contact')}
                  </Text>
                  <PhoneInput
                    containerStyle={{
                      ...formStyles.comTextInput,
                      width: '100%',
                      backgroundColor: '#f1f1f1',
                    }}
                    textContainerStyle={{backgroundColor: '#f1f1f1'}}
                    textInputStyle={{height: 55}}
                    ref={phoneInputs}
                    defaultValue={customerInfo.phone_no
                      .replace(/[^0-9]/g, '')
                      .replace(
                        /(\d{3})(\d{1,4})?(\d{1,4})?/,
                        (_, p1, p2, p3) => {
                          let result = '';
                          if (p1) {
                            result = `${p1}`;
                          }
                          if (p2) {
                            result += `-${p2}`;
                          }
                          if (p3) {
                            result += `-${p3}`;
                          }
                          return result;
                        },
                      )}
                    defaultCode="KR"
                    layout="first"
                    key={'phone_no'}
                    countryPickerProps={{withAlphaFilter: true}}
                    onChangeText={value => {
                      updateCustomerById({
                        setObj: setCustomerInfo,
                        obj: customerInfo,
                        id: item?.id,
                        value: value,
                        key: 'phone_no',
                      });
                    }}
                    withDarkTheme
                    withShadow={false}
                    autoFocus={false}
                  />
                </View>
                <View style={formStyles.inputBox}>
                  <Text style={formStyles.comTextLabel}>
                    {t('common:emailAddress')}
                  </Text>
                  <TextInput
                    value={customerInfo?.email_addr}
                    onChangeText={value =>
                      updateCustomerById({
                        setObj: setCustomerInfo,
                        obj: customerInfo,
                        id: item?.id,
                        value: value,
                        key: 'email_addr',
                      })
                    }
                    style={[formStyles.comTextInput]}
                    autoCapitalize="none"
                    placeholder={t('common:enterYourEmail')}
                  />
                </View>
              </View>
              {/*  Book info  */}

              <FlatList data={personsRoomInfo} renderItem={renderItem} />
              {/* Pay */}
              <View style={[reserveDtStyles.sectionBorderWrap]}>
                <View style={[reserveDtStyles.infoBox]}>
                  <Text style={reserveDtStyles.infoTit}>
                    {t('common:paymentMethod')}
                  </Text>
                </View>
                <View style={reserveStyles.payList}>
                  {payMethod?.length &&
                    payMethod?.map(item => {
                      // loginUser?.accessToken ? (

                      return (
                        <>
                          <TouchableOpacity
                            style={[
                              paymentSelected.includes(item.comm_code)
                                ? reserveStyles.payIsSelected
                                : reserveStyles.payItem,
                            ]}
                            onPress={() => handlePayment(item.comm_code)}>
                            <Image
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
                              {item?.code_nm}
                            </Text>
                          </TouchableOpacity>
                        </>
                      );
                    })}
                </View>
              </View>

              {/* final price */}

              <View style={[reserveDtStyles.sectionBorderWrap]}>
                <View style={[reserveDtStyles.infoBox]}>
                  <Text style={reserveDtStyles.infoTit}>
                    {t('common:finalPayPrice')}
                  </Text>
                </View>
                <View style={[reserveDtStyles.infoBox]}>
                  <Text style={reserveDtStyles.infoTxt}>
                    {t('common:depositPay')}
                  </Text>
                  {bookHotel?.occupancy_pricing?.map(item => {
                    return (
                      <>
                        {item?.type === 'total_rate' ? (
                          <Text style={reserveDtStyles.infoTxt}>
                            {NumbersWithCommas(item?.value)} {item?.currency}
                          </Text>
                        ) : null}
                      </>
                    );
                  })}
                </View>
                <View style={[reserveDtStyles.infoBox]}>
                  <Text style={reserveDtStyles.infoTxt}>
                    {t('common:discount')}
                  </Text>
                  <Text style={reserveDtStyles.infoTxt}>
                    {NumbersWithCommas(discountAmount)} {t('common:currency')}
                  </Text>
                </View>
                <View style={[reserveDtStyles.infoBox, reserveDtStyles.total2]}>
                  <Text style={reserveDtStyles.roomInfoTxt}>
                    {t('common:totalPrice')}
                  </Text>
                  {bookHotel?.occupancy_pricing?.map(item => {
                    return (
                      <>
                        {item?.type === 'total_rate' ? (
                          <Text style={reserveDtStyles.infoTxt}>
                            {NumbersWithCommas(item?.value - discountAmount)}{' '}
                            {item?.currency}
                          </Text>
                        ) : null}
                      </>
                    );
                  })}
                </View>
                {paymentSelected[0] === 'WAFL' ? (
                  <View style={reserveDtStyles.alertBox}>
                    <Text style={reserveDtStyles.alertTxtBlue}>
                      WAFL {t('common:NotesPayment')}
                    </Text>
                    <TouchableOpacity onPress={fnOpenModalPay}>
                      <FastImage
                        source={require('../../assets/img/icon_question.png')}
                        style={reserveDtStyles.icoQuestion}
                      />
                    </TouchableOpacity>
                  </View>
                ) : null}
                <View style={reserveDtStyles.alertBox}>
                  <Text style={reserveDtStyles.alertTxtBlue}>
                    {t('common:precautions')}
                  </Text>
                  <TouchableOpacity onPress={fnOpenModalReserve}>
                    <FastImage
                      source={require('../../assets/img/icon_question.png')}
                      style={reserveDtStyles.icoQuestion}
                    />
                  </TouchableOpacity>
                </View>
              </View>
              {/* Important Reservation Information */}
              <View style={[reserveDtStyles.sectionBorderWrap]}>
                <>
                  <View style={[reserveDtStyles.infoBox]}>
                    <Text style={reserveDtStyles.infoTit}>
                      {t('common:ImportantReservation')}
                    </Text>
                  </View>
                  <FlatList
                    data={bookHotel?.add_info?.base_info}
                    renderItem={({item, index}) => {
                      return (
                        <View
                          key={index}
                          style={reserveDtStyles.reservationInfo}>
                          <Icon name={'dot-single'} size={20} />
                          <Text
                            style={{
                              fontSize: 13,
                              fontFamily: Var.defaultFont,
                              color: item.color,
                              margin: 5,
                            }}>
                            {item?.cont}
                          </Text>
                        </View>
                      );
                    }}
                  />
                </>
                <>
                  <View style={[reserveDtStyles.infoBox]}>
                    <Text style={reserveDtStyles.infoTit}>
                      {t('common:checkIn')}
                    </Text>
                  </View>
                  <FlatList
                    data={bookHotel?.add_info?.check_in}
                    renderItem={({item, index}) => {
                      return (
                        <View
                          key={index}
                          style={reserveDtStyles.reservationInfo}>
                          <Icon name={'dot-single'} size={20} />
                          <Text style={reserveDtStyles.infoText}>
                            {item?.cont}
                          </Text>
                        </View>
                      );
                    }}
                  />
                </>
                <>
                  <View style={[reserveDtStyles.infoBox]}>
                    <Text style={reserveDtStyles.infoTit}>
                      {t('common:checkOut')}
                    </Text>
                  </View>
                  <FlatList
                    data={bookHotel?.add_info?.check_out}
                    renderItem={({item, index}) => {
                      return (
                        <View
                          key={index}
                          style={reserveDtStyles.reservationInfo}>
                          <Icon name={'dot-single'} size={20} />
                          <Text style={reserveDtStyles.infoText}>
                            {item?.cont}
                          </Text>
                        </View>
                      );
                    }}
                  />
                </>
                <>
                  <View style={[reserveDtStyles.infoBox]}>
                    <Text style={reserveDtStyles.infoTit}>
                      {t('common:Specialcheckin')}
                    </Text>
                  </View>
                  <View style={reserveDtStyles.reservationInfo}>
                    <Icon name={'dot-single'} size={20} />
                    <Text style={reserveDtStyles.infoText}>
                      {bookHotel?.add_info?.special_check_in}
                    </Text>
                  </View>
                </>
                <>
                  <View style={[reserveDtStyles.infoBox]}>
                    <Text style={reserveDtStyles.infoTit}>
                      {t('common:Thingstoknow')}
                    </Text>
                  </View>
                  <FlatList
                    data={bookHotel?.add_info?.things_know}
                    renderItem={({item, index}) => {
                      return (
                        <View
                          key={index}
                          style={reserveDtStyles.reservationInfo}>
                          <Icon name={'dot-single'} size={20} />
                          <Text style={reserveDtStyles.infoText}>
                            {item?.cont}
                          </Text>
                        </View>
                      );
                    }}
                  />
                </>
                <>
                  <View style={[reserveDtStyles.infoBox]}>
                    <Text style={reserveDtStyles.infoTit}>
                      {t('common:otherOptions')}
                    </Text>
                  </View>
                  <FlatList
                    data={bookHotel?.add_info?.other_options}
                    renderItem={({item, index}) => {
                      return (
                        <View
                          key={index}
                          style={reserveDtStyles.reservationInfo}>
                          <Icon name={'dot-single'} size={20} />
                          <Text style={reserveDtStyles.infoText}>
                            {item?.cont}
                          </Text>
                        </View>
                      );
                    }}
                  />
                </>
                <View style={[reserveDtStyles.infoBox, {marginTop: 9}]}>
                  <Text style={reserveDtStyles.infoText}>
                    {bookHotel?.add_info?.bottom_desc}
                  </Text>
                </View>
              </View>

              {/* Careful Popup */}
              <ModalComponent
                modalVisible={modalVisiblePay}
                setModalVisible={setModalVisiblePay}>
                <ModalPay
                  modalVisible={modalVisiblePay}
                  setModalVisible={setModalVisiblePay}
                />
              </ModalComponent>
              <ModalComponent
                modalVisible={modalVisibleReserve}
                setModalVisible={setModalVisibleReserve}>
                <ModalReserve
                  modalVisible={modalVisibleReserve}
                  setModalVisible={setModalVisibleReserve}
                />
              </ModalComponent>
              {/* Agreement component */}
              <View style={[reserveDtStyles.sectionBorderWrap]}>
                <Agree
                  type="all"
                  allCheck={true}
                  handleCheckboxClick={index => handleCheckboxClick(index)}
                  handleCheckAllClick={handleCheckAllClick}
                  checkboxes={checkboxes}
                />
                <View style={[reserveDtStyles.mgTop50]}>
                  <ButtonComponent
                    onPress={handlePaymentMethod}
                    style={[buttonStyles.bgBlue, buttonStyles.btnBdrNone]}
                    title={
                      payRoomLoading ? (
                        <ActivityIndicator size="small" color="#ffff" />
                      ) : (
                        t('common:makePayment')
                      )
                    }
                    textType={[buttonStyles.fontWhite]}
                  />
                </View>
              </View>
            </>
          </ScrollView>
        )}
        <CustomWebview
          webviewSource={webviewSource}
          visible={isWebViewVisible}
          setVisible={setIsWebViewVisible}
        />

        <ModalComopnent
          modalVisible={isCancelPayModalVisible}
          setModalVisible={setIsCancelPayModalVisible}
          autoClose
          closeNav={null}>
          <Text>{t('common:cancelPayment')}</Text>
        </ModalComopnent>
      </View>
    </SafeAreaView>
  );
};

export default HotelReserve;
