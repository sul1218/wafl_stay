import {createActions} from 'reduxsauce';

const {Types, Creators} = createActions({
  bookingList: ['params'],
  bookingListSuccess: ['info'],
  bookingListFailure: ['error'],

  myFeedsList: ['params'],
  myFeedsListSuccess: ['info'],
  myFeedsListFailure: ['error'],

  hotelWishList: ['params'],
  hotelWishListSuccess: ['info'],
  hotelWishListFailure: ['error'],

  feedFollowList: ['params'],
  feedFollowListSuccess: ['info'],
  feedFollowListFailure: ['error'],

  feedFollowerList: ['params'],
  feedFollowerListSuccess: ['info'],
  feedFollowerListFailure: ['error'],

  score: ['params'],
  scoreSuccess: ['info'],
  scoreFailure: ['error'],

  paymentList: ['params'],
  paymentListSuccess: ['info'],
  paymentListFailure: ['error'],

  paymentDetail: ['params'],
  paymentDetailSuccess: ['info'],
  paymentDetailFailure: ['error'],

  paymentCancellation: ['params'],
  paymentCancellationSuccess: ['info'],
  paymentCancellationFailure: ['error'],

  userEvents: ['params'],
  userEventsSuccess: ['info'],
  userEventsFailure: ['error'],

  deleteFeed: ['params'],
  deleteFeedSuccess: ['info'],
  deleteFeedFailure: ['error'],

  reviewsList: ['params'],
  reviewsListSuccess: ['info'],
  reviewsListFailure: ['error'],

  deleteReview: ['params'],
  deleteReviewSuccess: ['info'],
  deleteReviewFailure: ['error'],

  reviewInfo: ['params'],
  reviewInfoSuccess: ['info'],
  reviewInfoFailure: ['error'],

  reviewUpdate: ['params'],
  reviewUpdateSuccess: ['info'],
  reviewUpdateFailure: ['error'],
});

export const myPageTypes = Types;
export const myPageCreators = Creators;
