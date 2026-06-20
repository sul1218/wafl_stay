import * as React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MainPage from '../screen/main'; //Main
import MenuScreen from '../screen/inc/MainPage'; //Main
// Login
import LoginPage from '../screen/Member/Login'; //Login
import NewPwPage from '../screen/Member/NewPw'; //Change Password
import NewPwOkPage from '../screen/Member/NewPwOk'; //Change Password Ok
import JoinPage from '../screen/Member/Join'; //Join Member
import JoinOkPage from '../screen/Member/JoinOk'; //Join Member Okl
import SearchHotelPage from '../screen/Search/Hotel'; //Search Hotels
// Search
import DatePage from '../screen/Search/Date'; //Search Hotels > Date
import RoomPage from '../screen/Search/Room'; //Search Hotels > Room
// Hotel Reservation
import HotelListPage from '../screen/Reserve/HotelList'; //Hotel Reserve List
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
// Reserved List
import VisitPlanNmPage from '../screen/Reserve/VisitPlanNm'; //Reservation confirm - Non member
import VisitPlanNmDetailPage from '../screen/Reserve/VisitPlanNmDetail'; //Reservation detail - Non member
import VisitPlanPage from '../screen/Reserve/VisitPlan'; //Reservation confirm - Member
import VisitPlanDetailPage from '../screen/Reserve/VisitPlanDetail'; //Reservation detail - Member
import VisitEndDetailPage from '../screen/Reserve/VisitEndDetail'; //Visit end detail
import RefundDetailPage from '../screen/Reserve/RefundDetail'; //Refund detail
import WriteReviewPage from '../screen/Reserve/WriteReview'; //Write Review
import WriteReviewOkPage from '../screen/Reserve/WriteReviewOk'; //Write Review Ok
import ReservationTab from '../screen/Reserve/ReservationTab';
//import ReservePage from '../screen/Reserve/VisitPlan';

// Community
import EventListPage from '../screen/Community/EventList';
import EventDetailPage from '../screen/Community/EventDetail';
import NoticeListPage from '../screen/Community/Notice';
import NoticeDetailPage from '../screen/Community/NoticeDetail';
import MagazineListPage from '../screen/Community/MagazineList';
import MagazineDetailPage from '../screen/Community/MagazineDetail';
import SpecialPriceListPage from '../screen/Community/SpecialPriceList';
import SpecialPriceDetailPage from '../screen/Community/SpecialPriceDetail';
import PayPage from '../screen/Common/Pay';
import PayOkPage from '../screen/Common/PayOk';
import PayFailPage from '../screen/Common/PayFail';


// MyActivity
import Mypage from '../screen/Mypage/Index';
import FollowPage from '../screen/Mypage/Follow';
import FollowDetailPage from '../screen/Mypage/FollowDetail';
import MyMenuPage from '../screen/Mypage/Menu';
import AgreePage from '../screen/Mypage/Agree';
import TermsPage from '../screen/Mypage/Terms';
import PrivatePage from '../screen/Mypage/Private';
import ProfilePage from '../screen/Mypage/Profile';
import LeavePage from '../screen/Mypage/Leave';
import MyEventListPage from '../screen/Mypage/EventList';
import FaqPage from '../screen/Mypage/Faq';
import PushPage from '../screen/Mypage/Push';
import MyReviewPage from '../screen/Mypage/ReviewList';
import MyWriteReviewPage from '../screen/Mypage/WriteReview';
import PayListPage from '../screen/Mypage/PayList';
import PayDetailPage from '../screen/Mypage/PayDetail';
import PayCompletePage from '../screen/Mypage/PayComplete';
import CouponListPage from '../screen/Mypage/CouponList';
import CouponRegisterPage from '../screen/Mypage/CouponRegister';
import ReserveListPage from '../screen/Mypage/ReserveList';
import LikeListPage from '../screen/Mypage/LikeList';
import LikeFeedListPage from '../screen/Mypage/LikeFeedList';

//Feed
import FeedListPage from '../screen/Feed/Index'; //Main
import FeedVideoPage from '../screen/Feed/Video'; //feed video
import FeedUploadPage from '../screen/Feed/Upload'; //feed Upload
import FeedUpdatePage from '../screen/Feed/Update'; //feed Upload
import MyVisitHotelPage from '../screen/Feed/MyVisit'; //video

//golf travel
import GolfList from '../screen/Golf/List';
import GolfDetail from '../screen/Golf/Detail';

//Overseas travel
import OverseasList from '../screen/Overseas/List';
import OverseasDetail from '../screen/Overseas/Detail';
import OverseasGallery from '../screen/Overseas/List';

//Recommend travel
import RecommendDetail from '../screen/Recommend/Detail';
import RecommendList from '../screen/Recommend/List';

import {useSelector} from 'react-redux';
import ModulePage from '../screen/inc/Module';
import Event1 from '../screen/Event/Event1';
import Event2 from '../screen/Event/Event2';
import UserPage from '../screen/Mypage/components/userPage';

const Stack = createNativeStackNavigator();

const StackNavigator = () => {
  const {user} = useSelector(state => state.user);
  //home
  return (
    <Stack.Navigator initialRouteName="Main">
      <Stack.Screen
        name="Main"
        component={MainPage}
        options={{headerShown: false}}
        screenOptions={{
          gestureEnabled: true,
          gestureDirection: 'horizontal',
        }}
      />
      <Stack.Screen
        name="Login"
        component={LoginPage}
        options={{headerShown: false}}
      />

      <Stack.Screen
        name="MenuScreen"
        component={MenuScreen}
        options={{headerShown: false}}
      />

      <Stack.Screen
        name="NewPw"
        component={NewPwPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="NewPwOk"
        component={NewPwOkPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Join"
        component={JoinPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="JoinOk"
        component={JoinOkPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="SearchHotel"
        component={SearchHotelPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="HList"
        component={HotelListPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="HDetail"
        component={HotelDetailPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="SelectDate"
        component={SelectDatePage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="RoomDetail"
        component={RoomDetailPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="HReserve"
        component={HotelReservePage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="ReserveOk"
        component={ReserveOkPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="ReserveFail"
        component={ReserveFailPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="HotelReview"
        component={HotelReviewPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Date"
        component={DatePage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Room"
        component={RoomPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Gallery"
        component={GalleryPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Movie"
        component={MoviePage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Map"
        component={MapPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="VisitPlanNm"
        component={VisitPlanNmPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="VisitPlanNmDetail"
        component={VisitPlanNmDetailPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="VisitPlan"
        component={VisitPlanPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="VisitPlanDetail"
        component={VisitPlanDetailPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="VisitEndDetail"
        component={VisitEndDetailPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="RefundDetail"
        component={RefundDetailPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="WriteReview"
        component={WriteReviewPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="WriteReviewOk"
        component={WriteReviewOkPage}
        options={{headerShown: false}}
      />
      {/* <Stack.Screen
        name="VisitPlan"
        component={ReservePage}
        options={{ headerShown : false }}
      /> */}
      <Stack.Screen
        name="EventList"
        component={EventListPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="EventDetail"
        component={EventDetailPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="NoticeList"
        component={NoticeListPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="NoticeDetail"
        component={NoticeDetailPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="MagazineList"
        component={MagazineListPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="MagazineDetail"
        component={MagazineDetailPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="SpecialPriceList"
        component={SpecialPriceListPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="SpecialPriceDetail"
        component={SpecialPriceDetailPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Pay"
        component={PayPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="PayOk"
        component={PayOkPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="PayFail"
        component={PayFailPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Mypage"
        component={Mypage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Follow"
        component={FollowPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="mainUserPage"
        component={UserPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="FollowDetail"
        component={FollowDetailPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="MyMenu"
        component={MyMenuPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Agree"
        component={AgreePage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Terms"
        component={TermsPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Private"
        component={PrivatePage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Profile"
        component={ProfilePage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Leave"
        component={LeavePage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="MyEventListPage"
        component={MyEventListPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Faq"
        component={FaqPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Push"
        component={PushPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="PayList"
        component={PayListPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="PayDetail"
        component={PayDetailPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="PayComplete"
        component={PayCompletePage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Review"
        component={MyReviewPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="MyWriteReview"
        component={MyWriteReviewPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="CouponList"
        component={CouponListPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="CouponRegister"
        component={CouponRegisterPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="ReserveList"
        component={ReserveListPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="LikeList"
        component={LikeListPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="LikeFeedList"
        component={LikeFeedListPage}
        options={{headerShown: false}}
      />

      {/*golf*/}
      <Stack.Screen
        name="GolfList"
        component={GolfList}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="GolfDetail"
        component={GolfDetail}
        options={{headerShown: false}}
      />

      <Stack.Screen
        name="OverseasList"
        component={OverseasList}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="OverseasDetail"
        component={OverseasDetail}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="OverseasGallery"
        component={OverseasGallery}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="RecommendList"
        component={RecommendList}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="RecommendDetail"
        component={RecommendDetail}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="FeedMain"
        component={FeedListPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="FeedVideoMain"
        component={FeedVideoPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="UploadMain"
        component={FeedUploadPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="UpdateFeed"
        component={FeedUpdatePage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="MyVisitHotelMain"
        component={MyVisitHotelPage}
        options={{headerShown: false}}
      />

      <Stack.Screen
        name="FeedUpload"
        component={FeedUploadPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Module"
        component={ModulePage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Event1"
        component={Event1}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Event2"
        component={Event2}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="FeedVideo"
        component={FeedVideoPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="ReservationTab"
        component={ReservationTab}
        options={{headerShown: false}}
      />
    </Stack.Navigator>
  );
};

export default StackNavigator;
