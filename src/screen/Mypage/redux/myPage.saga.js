import {call, put, takeEvery} from 'redux-saga/effects';
import {myPageCreators, myPageTypes} from './myPage.action';
import {
  getBookingList,
  feedListApi,
  wishListHotelsApi,
  getFeedFollowListApi,
  getFeedFollowerListApi,
  getScoresApi,
  getPaymentListApi,
  getPaymentDetailApi,
  PaymentCancellationApi,
  eventsList,
  deleteFeedApi,
  reviewsListApi,
  deleteReviewApi,
  getReviewInfoApi,
  putReviewUpdateApi,
} from './myPage.api';
import {feedCreators} from '../../Feed/redux/feed.action';

export function* watchMyPage() {
  yield takeEvery(myPageTypes.BOOKING_LIST, getBookingLists);
  yield takeEvery(myPageTypes.MY_FEEDS_LIST, getFeedsList);
  yield takeEvery(myPageTypes.HOTEL_WISH_LIST, getWishListHotels);
  yield takeEvery(myPageTypes.FEED_FOLLOW_LIST, getFeedFollowList);
  yield takeEvery(myPageTypes.FEED_FOLLOWER_LIST, getFeedFollowerList);
  yield takeEvery(myPageTypes.SCORE, getYourScores);
  yield takeEvery(myPageTypes.PAYMENT_LIST, getPaymentList);
  yield takeEvery(myPageTypes.PAYMENT_DETAIL, getPaymentDetail);
  yield takeEvery(myPageTypes.PAYMENT_CANCELLATION, postPaymentCancellation);
  yield takeEvery(myPageTypes.USER_EVENTS, userEventsList);
  yield takeEvery(myPageTypes.DELETE_FEED, deleteFeedVideo);
  yield takeEvery(myPageTypes.REVIEWS_LIST, getReviewsList);
  yield takeEvery(myPageTypes.DELETE_REVIEW, deleteReview);
  yield takeEvery(myPageTypes.REVIEW_INFO, getReviewInfo);
  yield takeEvery(myPageTypes.REVIEW_UPDATE, putUpdateReview);
}

function* getBookingLists(action) {
  try {
    const response = yield call(getBookingList, action.params.data);
    yield put(myPageCreators.bookingListSuccess(response?.data));
  } catch (error) {
    yield put(myPageCreators.bookingListFailure(error));
  }
}

function* getFeedsList(action) {
  try {
    const response = yield call(feedListApi, action.params.data);
    yield put(myPageCreators.myFeedsListSuccess(response?.data));
  } catch (error) {
    yield put(myPageCreators.myFeedsListFailure(error));
  }
}

function* getWishListHotels(action) {
  try {
    const response = yield call(wishListHotelsApi, action.params);
    yield put(myPageCreators.hotelWishListSuccess(response?.data));
  } catch (error) {
    yield put(myPageCreators.hotelWishListFailure(error));
  }
}

function* getFeedFollowList(action) {
  try {
    const response = yield call(getFeedFollowListApi, action.params);
    yield put(myPageCreators.feedFollowListSuccess(response?.data));
  } catch (error) {
    yield put(myPageCreators.feedFollowListFailure(error));
  }
}

function* getFeedFollowerList(action) {
  try {
    const response = yield call(getFeedFollowerListApi, action.params);
    yield put(myPageCreators.feedFollowerListSuccess(response?.data));
  } catch (error) {
    yield put(myPageCreators.feedFollowerListFailure(error));
  }
}

function* getYourScores(action) {
  try {
    const response = yield call(getScoresApi, action.params);
    yield put(myPageCreators.scoreSuccess(response?.data));
  } catch (error) {
    yield put(myPageCreators.scoreFailure(error));
  }
}

function* getPaymentList(action) {
  try {
    const response = yield call(getPaymentListApi, action.params);
    yield put(myPageCreators.paymentListSuccess(response?.data));
  } catch (error) {
    yield put(myPageCreators.paymentListFailure(error));
  }
}

function* getPaymentDetail(action) {
  try {
    const response = yield call(getPaymentDetailApi, action.params);
    yield put(myPageCreators.paymentDetailSuccess(response?.data));
  } catch (error) {
    yield put(myPageCreators.paymentDetailFailure(error));
  }
}

function* postPaymentCancellation(action) {
  try {
    const response = yield call(PaymentCancellationApi, action.params);
    yield put(myPageCreators.paymentCancellationSuccess(response?.data));
  } catch (error) {
    yield put(myPageCreators.paymentCancellationFailure(error));
  }
}

function* userEventsList(action) {
  try {
    const response = yield call(eventsList, action.params);
    yield put(myPageCreators.userEventsSuccess(response?.data));
  } catch (error) {
    yield put(myPageCreators.userEventsFailure(error));
  }
}

function* deleteFeedVideo(action) {
  try {
    const response = yield call(deleteFeedApi, action.params);
    response?.messageCode === 200
      ? action?.params?.condition
        ? yield put(
            myPageCreators.myFeedsList({
              data: {
                per_page: 10,
                curr_pgae: 0,
                sort_by: 'mypage',
              },
            }),
          )
        : yield put(
            feedCreators.feedYourList({
              data: {
                user_seq: action?.params?.user_seq,
                per_page: 10,
                curr_pgae: 1,
                sort_by: 'best',
              },
              lang: action?.params?.lang,
            }),
          )
      : null;
    yield put(myPageCreators.deleteFeedSuccess(response?.data));
  } catch (error) {
    yield put(myPageCreators.deleteFeedFailure(error));
  }
}

function* getReviewsList(action) {
  try {
    const response = yield call(reviewsListApi, action.params);

    yield put(myPageCreators.reviewsListSuccess(response?.data));
  } catch (error) {
    yield put(myPageCreators.reviewsListFailure(error));
  }
}

function* getReviewInfo(action) {
  try {
    const response = yield call(getReviewInfoApi, action.params);
    yield put(myPageCreators.reviewInfoSuccess(response?.data));
  } catch (error) {
    yield put(myPageCreators.reviewInfoFailure(error));
  }
}

function* deleteReview(action) {
  try {
    const response = yield call(deleteReviewApi, action.params);
    response?.messageCode === 200
      ? yield put(myPageCreators.reviewsList(action.params))
      : null;
    yield put(myPageCreators.deleteReviewSuccess(response?.data));
  } catch (error) {
    yield put(myPageCreators.deleteReviewFailure(error));
  }
}

function* putUpdateReview(action) {
  try {
    const response = yield call(putReviewUpdateApi, action.params.updatedData);
    response?.messageCode === 200
      ? yield put(myPageCreators.reviewsList(action.params.listData))
      : null;
    console.log('response?.data', response?.data);
    yield put(myPageCreators.reviewUpdateSuccess(response?.data));
  } catch (error) {
    yield put(myPageCreators.reviewUpdateFailure(error));
  }
}
