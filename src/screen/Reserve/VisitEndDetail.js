import React, {useState, useEffect} from 'react';
import {
  View,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Platform,
} from 'react-native';
import layoutStyles from '../../assets/styles/layout'; //layout style
import buttonStyles from '../../assets/styles/button'; //button style
import Header from '../../components/Inc/HeaderComponent'; //header component
import ButtonComponent from '../../components/Inc/ButtonComponent'; //button component
import ReservedHotelInfo from './_reservedHotelInfo';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import {hotelDetailCreators} from './HotelDetail/redux/hotelDetail.action';
import HotelDetailLoader from '../../components/skeltonLoaders/hotelDetailLoader';

// Visit end detail
const VisitEndDetail = ({route}) => {
  const {t, i18n} = useTranslation();
  const selectedLanguageCode = i18n.language;
  const {resv_seq, order_seq, expd_sche_id, order_no, resv_stat_cd} =
    route?.params;
  const {bookingViews, refundStatus} = useSelector(state => state.hotelDetail);
  const {refundLoader, bookingDetailLoader} = useSelector(
    state => state?.loadingStates,
  );
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const [modalVisible, setModalVisible] = useState(false);
  const fnOpenModal = () => {
    setModalVisible(true);
  };

  if (Platform.OS === 'android') {
    StatusBar.setBackgroundColor('#000');
    // StatusBar.setTranslucent(false);
    StatusBar.setBarStyle('light-content');
  }

  useEffect(() => {
    console.log(bookingViews);
    fetchData();
  }, []);
  const fetchData = () => {
    dispatch(
      hotelDetailCreators.bookingView({
        resv_seq: 1610,
        // resv_seq: resv_seq,
        lang: selectedLanguageCode,
      }),
    );
  };

  return (
    <SafeAreaView style={[layoutStyles.container, layoutStyles.containerBlack]}>
      <StatusBar
        translucent={false}
        backgroundColor={'#000'}
        barStyle={'light-content'}
      />
      <View style={layoutStyles.container}>
        <Header title={t('common:historyOfVisitCompletion')} />
        <ScrollView>
          <View style={layoutStyles.pageBottom}>
            {bookingDetailLoader ? (
              <HotelDetailLoader />
            ) : (
              <ReservedHotelInfo
                DetailData={bookingViews}
                order_no={order_no}
              />
            )}
          </View>
        </ScrollView>
        <View style={[buttonStyles.wrap]}>
          <ButtonComponent
            onPress={() =>
              navigation.navigate('ReserveUpload', {
                screen: 'Reserve',
                data: bookingViews?.hotel_info,
              })
            }
            title={t('common:feedUpload')}
            style={[
              buttonStyles.bgBlue,
              buttonStyles.btnBdrNone,
              buttonStyles.flex1,
            ]}
            textType={buttonStyles.fontWhite}
            beforeIcon={require('../../assets/img/icon_search.png')}
            beforeIconType={buttonStyles.iconSearch}
          />
          <ButtonComponent
            onPress={() =>
              navigation.navigate('WriteReview', {
                hotelData: bookingViews?.hotel_info,
                resv_seq: resv_seq,
              })
            }
            style={[
              buttonStyles.lineBlue,
              buttonStyles.btnBdrNone,
              buttonStyles.flex1,
            ]}
            title={t('common:writeReview')}
            textType={buttonStyles.fontBlue}
          />
          <ButtonComponent
            onPress={() =>
              navigation?.navigate('ReserveHDetail', {
                hotel_id: bookingViews?.hotel_info?.hotel_id,
                screen: 'Reserve',
                // routeFlag: true,
              })
            }
            style={[
              buttonStyles.bgBlue,
              buttonStyles.btnBdrNone,
              buttonStyles.flex1,
            ]}
            title={t('common:reBook')}
            textType={buttonStyles.fontWhite}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default VisitEndDetail;
