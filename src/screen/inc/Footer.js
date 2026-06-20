import React from 'react';
// import {NavigationContainer} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {Text} from 'react-native';
import MainPage from '../main';
import ReservePage from '../Reserve/VisitPlan';

// import EventScreen from '../Event/index';
// import FeedScreen from '../Feed/index';
// import UploadScreen from '../Feed/upload';
// import FUllVideoPlayer from '../video/fullview';
// import EventViewScreen from '../event/view';
// import HotelScreen from '../reservation/index';
// import HotelDetailScreen from '../reservation/detail';
// import SuggestionScreen from '../suggestion/index';
// import SuggestionDetailScreen from '../suggestion/detail';
// import ExchangeDetailScreen from '../exchange/index';

//import Icon from 'react-native-vector-icons/MaterialIcons';

const Tab = createBottomTabNavigator();

function Footer() {
  return (
    <Tab.Navigator
      initialRouteName="Main"
      screenOptions={{
        showIcon: false,
        tabBarLabelStyle: {
          fontWeight: '300',
          fontSize: 15,
          bottom: 15,
        },
        tabBarIconStyle: {display: 'none'},
      }}>
      <Tab.Screen
        name="Feed"
        component={FeedScreen}
        options={{
          title: t('common:feed'),
          headerShown: false,
        }}
      />
      <Tab.Screen
        name="VisitPlan"
        component={ReservePage}
        options={{
          title: t('common:reservationDetail'),
          headerShown: false,
        }}
      />
      <Tab.Screen
        name="Main"
        component={MainPage}
        options={{
          title: t('common:home'),
          headerShown: false,
        }}
      />
      <Tab.Screen
        name="Event"
        component={EventScreen}
        options={{
          title: t('common:event'),
          headerShown: false,
        }}
      />
      <Tab.Screen
        name="Mypage"
        component={MypageScreen}
        options={{
          title: t('common:myActivity'),
          headerShown: false,
        }}
      />
      <Tab.Screen
        name="ReserveIndex"
        component={HotelScreen}
        options={{
          title: t('common:reservationDetail'),
          headerShown: false,
          tabBarStyle: {
            display: 'none',
          },
          tabBarButton: () => null,
        }}
      />
    </Tab.Navigator>
  );
}

export default Footer;
