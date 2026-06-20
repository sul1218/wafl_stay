import {createActions} from 'reduxsauce';

const {Types, Creators} = createActions({
  hotelDetail: ['params'],
  hotelDetailSuccess: ['info'],
  hotelDetailFailure: ['error'],

  hotelFeeds: ['params'],
  hotelFeedsSuccess: ['info'],
  hotelFeedsFailure: ['error'],

  hotelFeedsFavourite: ['params'],
  hotelFeedsFavouriteSuccess: ['info'],
  hotelFeedsFavouriteFailure: ['error'],

  hotelRooms: ['params'],
  hotelRoomsInfo: ['params'],
  hotelRoomsSuccess: ['info'],
  hotelRoomsFailure: ['error'],

  payMethod: ['params'],
  payMethodSuccess: ['info'],
  payMethodFailure: ['error'],

  bookHotel: ['params'],
  bookHotelSuccess: ['info'],
  bookHotelFailure: ['error'],

  holdBooking: ['params'],
  holdBookingSuccess: ['info'],
  holdBookingFailure: ['error'],

  resumeBooking: ['params'],
  resumeBookingSuccess: ['info'],
  resumeBookingFailure: ['error'],

  hotelReviews: ['params'],
  hotelReviewsSuccess: ['info'],
  hotelReviewsFailure: ['error'],

  hotelRating: ['params'],
  hotelRatingSuccess: ['info'],
  hotelRatingFailure: ['error'],

  setOrderNo: ['order_no'],
  setGoodsName: ['goods_name'],
  setResvEmail: ['resv_email'],
  setPayTgAmount: ['pay_tg_amount'],
  setPayInfoReceived: ['pay_info_received'],

  bookingView: ['params'],
  bookingViewSuccess: ['info'],
  bookingViewFailure: ['error'],

  bookingSearch: ['params'],
  bookingSearchSuccess: ['info'],
  bookingSearchFailure: ['error'],

  bookingCancle: ['params'],
  bookingCancleSuccess: ['info'],
  bookingCancleFailure: ['error'],

  favouriteHotel: ['params'],
  favouriteHotelSuccess: ['info'],
  favouriteHotelFailure: ['error'],

  payRoom: ['params'],
  payRoomSuccess: ['info'],
  payRoomFailure: ['error'],

  postReview: ['params'],
  postReviewSuccess: ['info'],
  postReviewFailure: ['error'],
});

export const hotelDetailTypes = Types;
export const hotelDetailCreators = Creators;
