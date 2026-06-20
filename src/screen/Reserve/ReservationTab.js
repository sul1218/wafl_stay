import React, {useEffect, useState} from 'react';
import {
  SafeAreaView,
  BackHandler,
  StatusBar,
  View,
  Platform,
} from 'react-native';
import {useTranslation} from 'react-i18next';
import Header from '../../components/Inc/HeaderComponent'; //header component
import SubTabs from '../../components/Inc/subTabs';
import layoutStyles from '../../assets/styles/layout'; //layout style
import {reservationTab} from '../Mypage/utils';
import VisitPlan from './VisitPlan';
import ReservationPlan from '../Mypage/ReserveList';
import {RefundDetails} from './components/ReservationTab/RefundDetails';
import {myPageCreators} from '../Mypage/redux/myPage.action';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/native';

export default function ReservationTab({route}) {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const [selectedTab, setSelectedTab] = useState(t('common:planToVisit'));
  const [selectedStartDate, setSelectedStartDate] = useState('');
  const [selectedEndDate, setSelectedEndDate] = useState('');
  const [firstTime, setFirstTime] = useState(true);

  const dispatch = useDispatch();
  const getMyList = value => {
    dispatch(
      myPageCreators.bookingList({
        data: {
          list_type: value,
          start_date: selectedStartDate,
          end_date: selectedEndDate,
        },
      }),
    );
  };

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => true,
    );
    return () => backHandler.remove();
  }, []);

  useEffect(() => {
    if (firstTime) {
      getMyList('RV10');
    }
  }, []);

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
        <Header
          title={t('common:reservationConfirm')}
          route={'Tab1'}
          params={route?.params}
        />
        <>
          <SubTabs
            selectedTab={selectedTab}
            setSelectedTab={setSelectedTab}
            tab={reservationTab(t)}
            getMyList={getMyList}
            setFirstTime={setFirstTime}
          />
          {selectedTab === t('common:planToVisit') ? (
            <ReservationPlan
              setSelectedStartDate={setSelectedStartDate}
              selectedStartDate={selectedStartDate}
              setSelectedEndDate={setSelectedEndDate}
              selectedEndDate={selectedEndDate}
              getMyList={getMyList}
            />
          ) : selectedTab === t('common:historyOfVisitCompletion') ? (
            <VisitPlan />
          ) : selectedTab === t('common:refundCompletedDetail') ? (
            <RefundDetails />
          ) : null}
        </>
      </View>
    </SafeAreaView>
  );
}
