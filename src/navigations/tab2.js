import * as React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import FeedListPage from '../screen/Feed/Index'; //Main
import FeedVideoPage from '../screen/Feed/Video'; //feed video
import FeedUploadPage from '../screen/Feed/Upload'; //feed Upload
import MyVisitHotelPage from '../screen/Feed/MyVisit'; //video
import UserPage from '../screen/Mypage/components/userPage';
import HotelDetailPage from '../screen/Reserve/HotelDetail'; //Hotel Detail
import HotelReviewPage from '../screen/Reserve/HotelReview'; //Hotel Review
import LoginPage from '../screen/Member/Login'; //Login
import HotelReservePage from '../screen/Reserve/HotelReserve'; //Hotel Reserve

const Stack = createNativeStackNavigator();

const StackNavigator2 = () => {
  //feed
  return (
    <Stack.Navigator initialRouteName="Feed">
      <Stack.Screen
        name="Feed"
        component={FeedListPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="FeedVideo"
        component={FeedVideoPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Upload"
        component={FeedUploadPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="MyVisitHotel"
        component={MyVisitHotelPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="feedUserPage"
        component={UserPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="LoginFeed"
        component={LoginPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="HDetailFeed"
        component={HotelDetailPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="HotelReviewFeed"
        component={HotelReviewPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="HReserve"
        component={HotelReservePage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="HDetail"
        component={HotelDetailPage}
        options={{headerShown: false}}
      />
      {/*<Stack.Screen name="Upload" component={UploadScreen} options={{ headerShown : false }} /> */}
    </Stack.Navigator>
  );
};

export default StackNavigator2;
