import * as React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import ReservePage from '../screen/Reserve/VisitPlan';
import VisitPlanNmPage from '../screen/Reserve/VisitPlanNm';
import FeedUploadPage from '../screen/Feed/Upload'; //feed Upload
import VisitPlanNmDetailPage from '../screen/Reserve/VisitPlanNmDetail'; //Reservation detail - Non member
import VisitPlanPage from '../screen/Reserve/VisitPlan'; //Reservation confirm - Member
import VisitPlanDetailPage from '../screen/Reserve/VisitPlanDetail'; //Reservation detail - Member
import VisitEndDetailPage from '../screen/Reserve/VisitEndDetail'; //Visit end detail
import RefundDetailPage from '../screen/Reserve/RefundDetail'; //Refund detail
import WriteReviewPage from '../screen/Reserve/WriteReview'; //Write Review
import WriteReviewOkPage from '../screen/Reserve/WriteReviewOk'; //Write Review Ok
import {useSelector} from 'react-redux';
import ReservationTab from '../screen/Reserve/ReservationTab';
import UserPage from '../screen/Mypage/components/userPage';
import FeedListPage from '../screen/Feed/Index';
import HotelDetailPage from '../screen/Reserve/HotelDetail'; //Hotel Detail
import MyVisitHotelPage from '../screen/Feed/MyVisit'; //video
import HotelReviewPage from '../screen/Reserve/HotelReview'; //Hotel Review
import GalleryPage from '../screen/Reserve/Gallery'; //Gallery Image
import HotelReservePage from '../screen/Reserve/HotelReserve'; //Hotel Reserve
import FeedVideoPage from '../screen/Feed/Video'; //feed video
import MyReviewPage from '../screen/Mypage/ReviewList';
import MyReviewModifyPage from '../screen/Mypage/ReviewModify';

const Stack = createNativeStackNavigator();

const StackNavigator3 = () => {
  const {loginUser} = useSelector(state => state.user);
  //예약내역
  return (
    <Stack.Navigator initialRouteName="ReservationTab">
      {!loginUser?.accessToken ? (
        <>
          <Stack.Screen
            name="VisitPlanNm"
            component={VisitPlanNmPage}
            options={{headerShown: false}}
            initialParams={{bottom: true}}
          />
          <Stack.Screen
            name="VisitPlanDetail"
            component={VisitPlanDetailPage}
            options={{headerShown: false}}
          />
        </>
      ) : (
        <>
          <Stack.Screen
            name="ReservationTab"
            component={ReservationTab}
            options={{headerShown: false}}
            initialParams={{bottom: true}}
          />
          <Stack.Screen
            name="VisitPlan"
            component={ReservePage}
            options={{headerShown: false}}
          />

          <Stack.Screen
            name="VisitPlanNmDetail"
            component={VisitPlanNmDetailPage}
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
          <Stack.Screen
            name="userPage"
            component={UserPage}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="Feed"
            component={FeedListPage}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="ReserveHDetail"
            component={HotelDetailPage}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="ReserveUpload"
            component={FeedUploadPage}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="ReserveHotelPage"
            component={MyVisitHotelPage}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="HotelReviewReserve"
            component={HotelReviewPage}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="GalleryReserve"
            component={GalleryPage}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="ReserveHReserve"
            component={HotelReservePage}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="FeedVideoReserve"
            component={FeedVideoPage}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="ReviewReserve"
            component={MyReviewPage}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="ReserveReviewModify"
            component={MyReviewModifyPage}
            options={{headerShown: false}}
          />
        </>
      )}
    </Stack.Navigator>
  );
};

export default StackNavigator3;
