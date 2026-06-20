import * as React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import NoticePage from '../screen/Community/Notice';
import EventListPage from '../screen/Community/EventList';
import EventDetailPage from '../screen/Community/EventDetail';
import NoticeListPage from '../screen/Community/Notice';
import NoticeDetailPage from '../screen/Community/NoticeDetail';
import MagazineListPage from '../screen/Community/MagazineList';
import MagazineDetailPage from '../screen/Community/MagazineDetail';
import SpecialPriceListPage from '../screen/Community/SpecialPriceList';
import SpecialPriceDetailPage from '../screen/Community/SpecialPriceDetail';
import UserPage from '../screen/Mypage/components/userPage';
import HotelDetailPage from '../screen/Reserve/HotelDetail'; //Hotel Detail

const Stack = createNativeStackNavigator();

const StackNavigator4 = () => {
  //소식
  return (
    <Stack.Navigator initialRouteName="Notice">
      <Stack.Screen
        name="Notice"
        component={NoticePage}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="NoticeDetail"
        component={NoticeDetailPage}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="userPage"
        component={UserPage}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="HDetail"
        component={HotelDetailPage}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};

export default StackNavigator4;
