import {createReducer} from 'reduxsauce';
import initialStates from '../../../../redux/store/initialStates';
import {hotelDetailTypes} from './hotelDetail.action';
import {resetTypes} from '../../../../redux/action/reset.action';
import {holdBookingApi} from './hotelDetail.api';

export const INITIAL_STATE = initialStates.hotelDetail;

const hotelDetailSuccess = (state, {info}) => ({
  ...state,
  hotelDetail: info?.data,
});

const hotelFeedsSuccess = (state, {info}) => ({
  ...state,
  hotelFeeds: info?.data?.dataList,
});

const hotelRoomsSuccess = (state, {info}) => ({
  ...state,
  hotelRooms: info?.data?.dataList,
  hotelRoomsInfo: {
    check_in: info?.data?.check_in,
    check_out: info?.data?.check_out,
    occupancy: info?.data?.occupancy,
  },
});

const payMethodSuccess = (state, {info}) => ({
  ...state,
  payMethod: info?.data?.dataList,
});

const hotelReviewsSuccess = (state, {info}) => {
  return {
    ...state,
    hotelReviews: info?.concat
      ? {
          ...state.hotelReviews,
          data: {
            ...state.hotelReviews.data,
            dataList: [
              ...state.hotelReviews.data?.dataList,
              ...info?.data?.data?.dataList,
            ],
          },
        }
      : info?.data,
  };
};

const bookHotelSuccess = (state, {info}) => {
  return {...state, bookHotel: info?.data};
};

const holdBookingSuccess = (state, {info}) => {
  return {...state, holdBooking: info?.data};
};
const hotelRatingSuccess = (state, {info}) => ({
  ...state,
  hotelRating: info?.data,
});
const bookingViewSuccess = (state, {info}) => ({
  ...state,
  bookingViews: info?.data,
  refundStatus: '',
});
const bookingSearchSuccess = (state, {info}) => ({
  ...state,
  bookingSearch: info?.data,
});

const resumeBookingSuccess = (state, {info}) => ({
  ...state,
  bookingSuccess: info,
});

const bookingCancleSuccess = (state, {info}) => {
  return {
    ...state,
    refundStatus: info,
  };
};

// order number update
const setOrderNo = (state, {order_no}) => ({
  ...state,
  order_no,
});

// goods name update
const setGoodsName = (state, {goods_name}) => ({
  ...state,
  goods_name,
});

// buyer email update
const setResvEmail = (state, {resv_email}) => ({
  ...state,
  resv_email,
});

// payment amount update
const setPayTgAmount = (state, {pay_tg_amount}) => ({
  ...state,
  pay_tg_amount,
});

// check store has updated payment information
const setPayInfoReceived = (state, {pay_info_received}) => ({
  ...state,
  pay_info_received,
});
const favouriteHotelSuccess = (state, {info}) => {
  return {
    ...state,
    hotelDetail: {
      ...state.hotelDetail,
      this_favor: !state.hotelDetail.this_favor,
    },
  };
};

const feedListFavoriteSuccess = (state, {info}) => {
  return {
    ...state,
    hotelFeeds: state.hotelFeeds.map(item =>
      item.feed_id == info?.feed_id
        ? {
            ...item,
            this_favor: !item.this_favor,
            feed_favor: item.this_favor
              ? item.feed_favor - 1
              : item.feed_favor + 1,
          }
        : item,
    ),
  };
};

const postReviewSuccess = (state, {info}) => {
  return {
    ...state,
    reviewSuccess: info,
  };
};

const resetStates = () => INITIAL_STATE;

export const HANDLERS = {
  [hotelDetailTypes.HOTEL_DETAIL_SUCCESS]: hotelDetailSuccess,
  [hotelDetailTypes.HOTEL_FEEDS_SUCCESS]: hotelFeedsSuccess,
  [hotelDetailTypes.HOTEL_FEEDS_FAVOURITE_SUCCESS]: feedListFavoriteSuccess,
  [hotelDetailTypes.HOTEL_ROOMS_SUCCESS]: hotelRoomsSuccess,
  [hotelDetailTypes.PAY_METHOD_SUCCESS]: payMethodSuccess,
  [hotelDetailTypes.BOOK_HOTEL_SUCCESS]: bookHotelSuccess,
  [hotelDetailTypes.HOTEL_REVIEWS_SUCCESS]: hotelReviewsSuccess,
  [hotelDetailTypes.HOTEL_RATING_SUCCESS]: hotelRatingSuccess,
  [hotelDetailTypes.SET_ORDER_NO]: setOrderNo,
  [hotelDetailTypes.SET_GOODS_NAME]: setGoodsName,
  [hotelDetailTypes.SET_RESV_EMAIL]: setResvEmail,
  [hotelDetailTypes.SET_PAY_TG_AMOUNT]: setPayTgAmount,
  [hotelDetailTypes.SET_PAY_INFO_RECEIVED]: setPayInfoReceived,
  [hotelDetailTypes.RESUME_BOOKING_SUCCESS]: resumeBookingSuccess,
  [hotelDetailTypes.BOOKING_VIEW_SUCCESS]: bookingViewSuccess,
  [hotelDetailTypes.BOOKING_SEARCH_SUCCESS]: bookingSearchSuccess,
  [hotelDetailTypes.BOOKING_CANCLE_SUCCESS]: bookingCancleSuccess,
  [hotelDetailTypes.FAVOURITE_HOTEL_SUCCESS]: favouriteHotelSuccess,

  [hotelDetailTypes.POST_REVIEW_SUCCESS]: postReviewSuccess,

  [resetTypes.RESET_STATES]: resetStates,
};

export default createReducer(INITIAL_STATE, HANDLERS);
