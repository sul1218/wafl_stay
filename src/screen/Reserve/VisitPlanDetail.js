import React, {useState, useEffect} from 'react';
import {
  View,
  SafeAreaView,
  ActivityIndicator,
  Alert,
  FlatList,
  StatusBar,
  Platform,
} from 'react-native';
import layoutStyles from '../../assets/styles/layout'; //layout style
import buttonStyles from '../../assets/styles/button'; //button style
import textStyles from '../../assets/styles/text'; //text style
import Text from '../../components/Inc/TextComponent'; //text component
import Header from '../../components/Inc/HeaderComponent'; //header component
import ButtonComponent from '../../components/Inc/ButtonComponent'; //button component
import ModalComponent from '../../components/Inc/Modal'; //modal component
import ReservedHotelInfo from './_reservedHotelInfo';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import {hotelDetailCreators} from './HotelDetail/redux/hotelDetail.action';
import HotelDetailLoader from '../../components/skeltonLoaders/hotelDetailLoader';

// Reservation detail - Planned
const VisitPlanNmDetail = (props, {navigation}) => {
  const {resv_seq, order_seq, expd_sche_id, order_no, resv_stat_cd} =
    props?.route?.params;

  const {t, i18n} = useTranslation();
  const [modalVisible, setModalVisible] = useState(false);
  const selectedLanguageCode = i18n.language;
  const dispatch = useDispatch();
  const {bookingViews, refundStatus} = useSelector(state => state.hotelDetail);
  const {refundLoader, bookingDetailLoader} = useSelector(
    state => state?.loadingStates,
  );

  useEffect(() => {
    console.log(bookingViews);
    fetchData();
  }, []);
  const fetchData = () => {
    dispatch(
      hotelDetailCreators.bookingView({
        // resv_seq: 1610,
        resv_seq: resv_seq,
        lang: selectedLanguageCode,
      }),
    );
  };

  useEffect(() => {
    modalVisible
      ? (setModalVisible(false),
        refundStatus === 'Refund failed'
          ? Alert.alert(
              t('common:refundFailed'),
              t('common:canNotBeCanceled'),
              [
                {
                  text: t('common:OK'),
                  onPress: () => {},
                  style: 'cancel',
                },
              ],
              {
                cancelable: false,
              },
            )
          : fetchData())
      : null;
  }, [refundStatus]);

  const fnOpenModal = () => {
    setModalVisible(true);
  };

  const refundPayment = () => {
    dispatch(
      hotelDetailCreators.bookingCancle({
        resv_seq: resv_seq,
        lang: selectedLanguageCode,
      }),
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
        <Header title={t('common:reservationDetail')} />
        <FlatList
          data={[]}
          ListFooterComponent={
            bookingDetailLoader ? (
              <HotelDetailLoader />
            ) : (
              <ReservedHotelInfo
                DetailData={bookingViews}
                order_no={order_no}
              />
            )
          }
        />
        {bookingViews?.resv_status_cd === 'RV10' &&
        bookingViews?.refund_info?.refundable === true ? (
          <ButtonComponent
            onPress={fnOpenModal}
            style={[buttonStyles.bgBlue, buttonStyles.btnBdrNone]}
            title={t('common:refund')}
            textType={[buttonStyles.fontWhite]}
          />
        ) : (
          <ButtonComponent
            style={[buttonStyles.bgRed, buttonStyles.btnBdrNone]}
            disabled={true}
            title={
              bookingViews?.resv_status_cd === 'RV90'
                ? t('common:refundCompleted')
                : t('common:refundNotPossible')
            }
            textType={[buttonStyles.fontWhite]}
          />
        )}

        <ModalComponent
          modalVisible={modalVisible}
          setModalVisible={setModalVisible}>
          <View style={textStyles.container}>
            <Text style={textStyles.modalText}>
              {t('common:wouldYouCancelReservation')}
            </Text>
            <View style={[buttonStyles.wrap, buttonStyles.wrapSpace]}>
              <ButtonComponent
                title={t('common:cancel')}
                style={[
                  buttonStyles.bgWhite,
                  buttonStyles.btnSm,
                  buttonStyles.many,
                ]}
                textType={[buttonStyles.fontBlack, buttonStyles.font15]}
                onPress={() => setModalVisible(!modalVisible)}
              />
              <ButtonComponent
                title={
                  refundLoader ? (
                    <ActivityIndicator size="small" color="#ffff" />
                  ) : (
                    t('common:refund')
                  )
                }
                onPress={() => refundPayment()}
                style={[
                  buttonStyles.bgBlue,
                  buttonStyles.btnSm,
                  buttonStyles.many,
                ]}
                textType={[buttonStyles.fontWhite, buttonStyles.font15]}
              />
            </View>
          </View>
        </ModalComponent>
      </View>
    </SafeAreaView>
  );
};

export default VisitPlanNmDetail;
