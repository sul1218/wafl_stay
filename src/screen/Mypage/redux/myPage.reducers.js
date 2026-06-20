import {createReducer} from 'reduxsauce';
import initialStates from '../../../redux/store/initialStates';
import {myPageTypes} from './myPage.action';
import {resetTypes} from '../../../redux/action/reset.action';

export const INITIAL_STATE = initialStates.myPagesStates;

const bookingListSuccess = (state, {info}) => ({
  ...state,
  bookingLists: info,
});

const myFeedsListSuccess = (state, {info}) => ({
  ...state,
  feedsList: info,
});

const hotelWishListSuccess = (state, {info}) => {
  return {
    ...state,
    wishListHotels: info,
  };
};

const feedFollowListSuccess = (state, {info}) => {
  return {
    ...state,
    feedFollow: info,
  };
};

const feedLFollowerListSuccess = (state, {info}) => {
  return {
    ...state,
    feedFollower: info,
  };
};

const scoresListSuccess = (state, {info}) => {
  return {
    ...state,
    scores: info,
  };
};

const paymentListSuccess = (state, {info}) => {
  return {
    ...state,
    paymentList: info,
  };
};

const paymentDetailSuccess = (state, {info}) => {
  return {
    ...state,
    paymentDetail: info,
  };
};

const paymentCancellationSuccess = (state, {info}) => {
  return {
    ...state,
    paymentCencel: info,
  };
};

const userEventsSuccess = (state, {info}) => {
  return {
    ...state,
    userEvents: info,
  };
};

const reviewsListSuccess = (state, {info}) => {
  return {
    ...state,
    reviewsList: info,
  };
};

const reviewInfoSuccess = (state, {info}) => {
  return {
    ...state,
    reviewInfo: info,
  };
};

const reviewUpdateSuccess = (state, {info}) => {
  return {
    ...state,
    reviewUpdate: info,
  };
};

const resetStates = () => INITIAL_STATE;
export const HANDLERS = {
  [myPageTypes.BOOKING_LIST_SUCCESS]: bookingListSuccess,
  [myPageTypes.MY_FEEDS_LIST_SUCCESS]: myFeedsListSuccess,
  [myPageTypes.HOTEL_WISH_LIST_SUCCESS]: hotelWishListSuccess,
  [myPageTypes.FEED_FOLLOW_LIST_SUCCESS]: feedFollowListSuccess,
  [myPageTypes.FEED_FOLLOWER_LIST_SUCCESS]: feedLFollowerListSuccess,
  [myPageTypes.SCORE_SUCCESS]: scoresListSuccess,
  [myPageTypes.PAYMENT_LIST_SUCCESS]: paymentListSuccess,
  [myPageTypes.PAYMENT_DETAIL_SUCCESS]: paymentDetailSuccess,
  [myPageTypes.PAYMENT_CANCELLATION_SUCCESS]: paymentCancellationSuccess,
  [myPageTypes.USER_EVENTS_SUCCESS]: userEventsSuccess,
  [myPageTypes.REVIEWS_LIST_SUCCESS]: reviewsListSuccess,
  [myPageTypes.REVIEW_INFO_SUCCESS]: reviewInfoSuccess,
  [myPageTypes.REVIEW_UPDATE_SUCCESS]: reviewUpdateSuccess,
  [resetTypes.RESET_STATES]: resetStates,
};

export default createReducer(INITIAL_STATE, HANDLERS);
