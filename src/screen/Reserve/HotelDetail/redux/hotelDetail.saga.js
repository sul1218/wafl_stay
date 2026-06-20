import {call, put, takeEvery, all, delay, select} from 'redux-saga/effects';
import {hotelDetailTypes, hotelDetailCreators} from './hotelDetail.action';
import {
  bookHotelApi,
  hotelDetailApi,
  hotelFeedsApi,
  hotelRoomsApi,
  payMethodApi,
  holdBookingApi,
  hotelReviewsApi,
  hotelRatingApi,
  bookingViewApi,
  bookingSearchApi,
  cancleBookingApi,
  toggleHotelFavourite,
  hotelFeedLikeApi,
  postReviewApi,
} from './hotelDetail.api';
import NavigationService from '../../../../navigations/NavigationService';
import {Alert} from 'react-native';
import i18n from 'i18next';

function i18nTranslate(key) {
  return i18n.t(key, {ns: 'common'});
}

export function* watchHotelDetail() {
  yield takeEvery(hotelDetailTypes.HOTEL_DETAIL, getHotelDetail);
  yield takeEvery(hotelDetailTypes.HOTEL_FEEDS, getHotelFeeds);
  yield takeEvery(hotelDetailTypes.HOTEL_FEEDS_FAVOURITE, likeHotelFeed);
  yield takeEvery(hotelDetailTypes.HOTEL_ROOMS, getHotelRooms);
  yield takeEvery(hotelDetailTypes.PAY_METHOD, getPayMethodRooms);
  yield takeEvery(hotelDetailTypes.BOOK_HOTEL, getbookHotelRooms);
  yield takeEvery(hotelDetailTypes.HOLD_BOOKING, holdYourBooking);
  yield takeEvery(hotelDetailTypes.HOTEL_REVIEWS, getHotelReviews);
  yield takeEvery(hotelDetailTypes.HOTEL_RATING, getHotelRating);
  yield takeEvery(hotelDetailTypes.BOOKING_VIEW, getBookingViews);
  yield takeEvery(hotelDetailTypes.BOOKING_SEARCH, getbookingSearch);
  yield takeEvery(hotelDetailTypes.BOOKING_CANCLE, cancleBooking);
  yield takeEvery(hotelDetailTypes.FAVOURITE_HOTEL, toogleHotelFavouriteApi);
  yield takeEvery(hotelDetailTypes.POST_REVIEW, writeReview);
}
function* getHotelDetail(action) {
  try {
    const response = yield call(hotelDetailApi, action?.params);

    yield put(hotelDetailCreators.hotelDetailSuccess(response?.data));
  } catch (error) {
    yield put(hotelDetailCreators.hotelDetailFailure(error));
  }
}

function* getHotelFeeds(action) {
  try {
    const response = yield call(hotelFeedsApi, action?.params);
    yield put(hotelDetailCreators.hotelFeedsSuccess(response?.data));
  } catch (error) {
    yield put(hotelDetailCreators.hotelFeedsFailure(error));
  }
}

function* likeHotelFeed(action) {
  try {
    const response = yield call(hotelFeedLikeApi, action?.params);

    yield put(hotelDetailCreators.hotelFeedsFavouriteSuccess(response?.data));
  } catch (error) {
    yield put(hotelDetailCreators.hotelFeedsFavouriteFailure(error));
  }
}

function* getHotelRooms(action) {
  try {
    const response = yield call(hotelRoomsApi, action?.params);
    yield put(hotelDetailCreators.hotelRoomsSuccess(response?.data));
  } catch (error) {
    yield put(hotelDetailCreators.hotelRoomsFailure(error));
  }
}
function* getPayMethodRooms(action) {
  try {
    const response = yield call(payMethodApi, action?.params);

    console.log('getPayMethodRooms :', action?.params);
    yield put(hotelDetailCreators.payMethodSuccess(response?.data));
  } catch (error) {
    yield put(hotelDetailCreators.payMethodFailure(error));
  }
}
function* getbookHotelRooms(action) {
  try {
    const response = yield call(bookHotelApi, action?.params);

    yield put(hotelDetailCreators.bookHotelSuccess(response?.data));
  } catch (error) {
    yield put(hotelDetailCreators.bookHotelFailure(error));
  }
}

function* getHotelRating(action) {
  try {
    const response = yield call(hotelRatingApi, action?.params);

    yield put(hotelDetailCreators.hotelRatingSuccess(response?.data));
  } catch (error) {
    yield put(hotelDetailCreators.hotelRatingFailure(error));
  }
}

function* holdYourBooking(action) {
  try {
    const response = yield call(holdBookingApi, action?.params);

    const {
      data: {
        data: {booking_no: order_no, goods_name, resv_email, pay_tg_amount},
      },
    } = response;
    yield all([
      put(hotelDetailCreators.setOrderNo(order_no)),
      put(hotelDetailCreators.setGoodsName(goods_name)),
      put(hotelDetailCreators.setResvEmail(resv_email)),
      put(hotelDetailCreators.setPayTgAmount(pay_tg_amount)),
    ]);

    yield put(hotelDetailCreators.setPayInfoReceived(true));
    yield put(hotelDetailCreators.holdBookingSuccess(response?.data));
  } catch (error) {
    yield put(hotelDetailCreators.holdBookingFailure(error));
    console.error(error);
  }
}

function* getHotelReviews(action) {
  try {
    const response = yield call(hotelReviewsApi, action?.params);
    yield put(
      hotelDetailCreators.hotelReviewsSuccess({
        data: response?.data,
        concat: action.params.concat,
      }),
    );
  } catch (error) {
    yield put(hotelDetailCreators.hotelReviewsFailure(error));
  }
}

function* getBookingViews(action) {
  try {
    const response = yield call(bookingViewApi, action?.params);
    yield put(hotelDetailCreators.bookingViewSuccess(response?.data));
  } catch (error) {
    yield put(hotelDetailCreators.bookingViewFailure(error));
  }
}

function* cancleBooking(action) {
  try {
    const response = yield call(cancleBookingApi, action?.params);
    response?.data?.messageCode === 200
      ? yield put(
          hotelDetailCreators.bookingCancleSuccess('Refund successsfull'),
        )
      : yield put(hotelDetailCreators.bookingCancleSuccess('Refund failed'));
  } catch (error) {
    yield put(hotelDetailCreators.bookingCancleFailure(error));
  }
}

function* getbookingSearch(action) {
  try {
    const response = yield call(bookingSearchApi, action?.params);
    if (response?.data?.messageCode === 200 && response?.data?.data !== null) {
      NavigationService.navigateParams('VisitPlanDetail', {
        resv_seq: response?.data?.data?.resv_seq,
        order_seq: response?.data?.data?.order_seq,
        expd_sche_id: response?.data?.data?.expd_sche_id,
        order_no: response?.data?.data?.order_no,
        resv_stat_cd: response?.data?.data?.resv_stat_cd,
      });
    } else if (
      response?.data?.messageCode === 200 &&
      response?.data?.data === null
    ) {
      Alert.alert(
        // 말그대로 Alert를 띄운다
        i18nTranslate('Reservationinquiryfailed'), // 첫번째 text: 타이틀 제목
        i18nTranslate('PleaseTryAgain'),
        [
          {text: i18nTranslate('Confirm'), onPress: () => console.log('close')}, //버튼 제목
          // 이벤트 발생시 로그를 찍는다
        ],
        {cancelable: false},
      );
    }
    yield put(hotelDetailCreators.bookingSearchSuccess(response?.data));
  } catch (error) {
    yield put(hotelDetailCreators.bookingSearchFailure(error));
  }
}

function* toogleHotelFavouriteApi(action) {
  try {
    const response = yield call(toggleHotelFavourite, action.params);
    yield put(hotelDetailCreators.favouriteHotelSuccess(response?.data?.data));
  } catch (error) {
    yield put(hotelDetailCreators.favouriteHotelFailure(error));
  }
}

function* writeReview(action) {
  try {
    const response = yield call(postReviewApi, action.params);
    response?.data?.messageCode === 200
      ? NavigationService.navigate('WriteReviewOk')
      : null;
    yield put(hotelDetailCreators.postReviewSuccess(response?.data?.data));
  } catch (error) {
    yield put(hotelDetailCreators.postReviewFailure(error));
  }
}
