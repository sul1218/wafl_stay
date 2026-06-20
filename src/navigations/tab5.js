import * as React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MypageScreen from '../screen/Mypage/Index';
import MyMenuPage from '../screen/Mypage/Menu';
import AgreePage from '../screen/Mypage/Agree';
import TermsPage from '../screen/Mypage/Terms';
import PrivatePage from '../screen/Mypage/Private';
import ProfilePage from '../screen/Mypage/Profile';
import MyEventListPage from '../screen/Mypage/EventList';
import FaqPage from '../screen/Mypage/Faq';
import PushPage from '../screen/Mypage/Push';
import PayListPage from '../screen/Mypage/PayList';
import PayDetailPage from '../screen/Mypage/PayDetail';
import CouponListPage from '../screen/Mypage/CouponList';
import ReserveListPage from '../screen/Mypage/ReserveList';
import MyReviewPage from '../screen/Mypage/ReviewList';
import MyReviewModifyPage from '../screen/Mypage/ReviewModify';
import LikeListPage from '../screen/Mypage/LikeList';
import FeedVideoPage from '../screen/Feed/Video';
import FeedListPage from '../screen/Feed/Index'; //Main
import HotelDetailPage from '../screen/Reserve/HotelDetail'; //Hotel Detail
import SelectDatePage from '../screen/Reserve/SelectDate'; //Select Date
import RoomDetailPage from '../screen/Reserve/RoomDetail'; //Room Detail page
import HotelReservePage from '../screen/Reserve/HotelReserve'; //Hotel Reserve
import HotelReviewPage from '../screen/Reserve/HotelReview'; //Hotel Review
import GalleryPage from '../screen/Reserve/Gallery'; //Gallery Image
import MoviePage from '../screen/Reserve/Movie'; //Movie Image
import MapPage from '../screen/Reserve/Map'; //Map Image
import ReserveOkPage from '../screen/Reserve/ReserveOk'; //Reserve Ok
import ReserveFailPage from '../screen/Reserve/ReserveFail'; //Reserve Ok
import FeedUploadPage from '../screen/Feed/Upload'; //feed Upload
import FeedUpdatePage from '../screen/Feed/Update'; //feed Upload
import UserPage from '../screen/Mypage/components/userPage';
import ReservationTab from '../screen/Reserve/ReservationTab';
import VisitPlanDetailPage from '../screen/Reserve/VisitPlanDetail'; //Reservation detail - Member
import VisitEndDetailPage from '../screen/Reserve/VisitEndDetail'; //Visit end detail
import RefundDetailPage from '../screen/Reserve/RefundDetail'; //Refund detail
import MyVisitHotelPage from '../screen/Feed/MyVisit'; //video
import LeavePage from '../screen/Mypage/Leave';
import LoginPage from '../screen/Member/Login'; //Login

//VisitPlanDetail
//FeedVideoActivity

const Stack = createNativeStackNavigator();

const StackNavigator5 = () => {
  //나의활동
  return (
    <Stack.Navigator initialRouteName="Mypage">
      <Stack.Screen
        name="Mypage"
        component={MypageScreen}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="MyMenu"
        component={MyMenuPage}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Agree"
        component={AgreePage}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Terms"
        component={TermsPage}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Private"
        component={PrivatePage}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Profile"
        component={ProfilePage}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="MyEventListPage"
        component={MyEventListPage}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Faq"
        component={FaqPage}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Push"
        component={PushPage}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="PayList"
        component={PayListPage}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="PayDetail"
        component={PayDetailPage}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="CouponList"
        component={CouponListPage}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ReserveList"
        component={ReserveListPage}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Review"
        component={MyReviewPage}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ReviewModify"
        component={MyReviewModifyPage}
        options={{ headerShown: false }}
      />


      <Stack.Screen
        name="activityUserPage"
        component={UserPage}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="LikeList"
        component={LikeListPage}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Feed"
        component={FeedListPage}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="FeedVideo"
        component={FeedVideoPage}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="HDetailActivity"
        component={HotelDetailPage}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="SelectDate"
        component={SelectDatePage}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="RoomDetail"
        component={RoomDetailPage}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="HReserve"
        component={HotelReservePage}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ReserveOk"
        component={ReserveOkPage}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ReserveFail"
        component={ReserveFailPage}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="HotelReviewActivity"
        component={HotelReviewPage}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Gallery"
        component={GalleryPage}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Movie"
        component={MoviePage}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Map"
        component={MapPage}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="UploadActivity"
        component={FeedUploadPage}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="FeedUpdate"
        component={FeedUpdatePage}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ReservationTab"
        component={ReservationTab}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="VisitPlanDetail"
        component={VisitPlanDetailPage}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="VisitEndDetail"
        component={VisitEndDetailPage}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="RefundDetail"
        component={RefundDetailPage}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="MyVisitHotelActivity"
        component={MyVisitHotelPage}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Leave"
        component={LeavePage}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="LoginFeed"
        component={LoginPage}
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

export default StackNavigator5;
