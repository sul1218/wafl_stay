import {createReducer} from 'reduxsauce';
import initialStates from '../store/initialStates';
import {loginTypes} from '../../screen/Member/Login/redux/login.action';
import {joinTypes} from '../../screen/Member/Join/redux/join.action';
import {hotelSearchTypes} from '../../screen/Search/redux/hotelSearch.action';
import {feedTypes} from '../../screen/Feed/redux/feed.action';
import {hotelDetailTypes} from '../../screen/Reserve/HotelDetail/redux/hotelDetail.action';
import {myPageTypes} from '../../screen/Mypage/redux/myPage.action';
import {mainPageTypes} from '../../screen/main/redux/mainPage.action';
import {recommandedTravelTypes} from '../../screen/Recommend/redux/recommandedTravel.action';
import {overseasTravelTypes} from '../../screen/Overseas/redux/overseasTravel.action';
import {communityTypes} from '../../screen/Community/redux/community.action';

export const INITIAL_STATE = initialStates.loadingStates;

const loginStateStart = state => ({
  ...state,
  loginLoading: true,
});

const loginStateEnd = state => ({
  ...state,
  loginLoading: false,
});

const joinStateStart = state => ({
  ...state,
  joinLoading: true,
});

const joinStateEnd = state => ({
  ...state,
  joinLoading: false,
});

const hotelsListStart = state => ({
  ...state,
  hotelsListLoading: true,
});

const hotelsListEnd = state => ({
  ...state,
  hotelsListLoading: false,
});
const feedListSearchStart = state => ({
  ...state,
  feedListSearchLoading: true,
});

const feedListSearchEnd = state => ({
  ...state,
  feedListSearchLoading: false,
});

const hotelDetailStart = state => ({
  ...state,
  hotelDetailLoading: true,
});

const hotelDetailEnd = state => ({
  ...state,
  hotelDetailLoading: false,
});

const hotelSearchFiltersStart = state => ({
  ...state,
  hotelSearchFiltersLoading: true,
});

const hotelSearchFiltersEnd = state => ({
  ...state,
  hotelSearchFiltersLoading: false,
});

const hotelSearchCitiesStart = state => ({
  ...state,
  hotelSearchCitiesLoading: true,
});

const hotelSearchCitiesEnd = state => ({
  ...state,
  hotelSearchCitiesLoading: false,
});
const feedViewStart = state => ({
  ...state,
  feedViewLoading: true,
});

const feedViewEnd = state => ({
  ...state,
  feedViewLoading: false,
});

const makePaymentStart = state => ({
  ...state,
  hotelPaymentLoading: true,
});

const makePaymentEnd = state => ({
  ...state,
  hotelPaymentLoading: false,
});

const bookHotelStart = state => ({
  ...state,
  bookHotelLoading: true,
});

const bookHotelEnd = state => ({
  ...state,
  bookHotelLoading: false,
});
const feedListStart = state => ({
  ...state,
  feedListLoading: true,
});

const feedListEnd = state => ({
  ...state,
  feedListLoading: false,
});
const myFeedListStart = state => ({
  ...state,
  myFeedsListLoading: true,
});

const myFeedListEnd = state => ({
  ...state,
  myFeedsListLoading: false,
});

const bookingListStart = state => ({
  ...state,
  bookingListLoading: true,
});

const bookingListEnd = state => ({
  ...state,
  bookingListLoading: false,
});

const autoSearchStart = state => ({
  ...state,
  autoSearchLoading: true,
});

const autoSearchEnd = state => ({
  ...state,
  autoSearchLoading: false,
});

const searchHistoryStart = state => ({
  ...state,
  searchHistoryLoading: true,
});

const searchHistoryEnd = state => ({
  ...state,
  searchHistoryLoading: false,
});
const fetchRoomStart = state => ({
  ...state,
  hotelRoomsLoading: true,
});

const fetchRoomEnd = state => ({
  ...state,
  hotelRoomsLoading: false,
});

const fetchRatingStart = state => ({
  ...state,
  hotelRatingLoader: true,
});

const fetchRatingEnd = state => ({
  ...state,
  hotelRatingLoader: false,
});
const fetchReviewStart = state => ({
  ...state,
  hotelReviewLoader: true,
});

const fetchReViewEnd = state => ({
  ...state,
  hotelReviewLoader: false,
});

const refundStart = state => ({
  ...state,
  refundLoader: true,
});

const refundEnd = state => ({
  ...state,
  refundLoader: false,
});

const bookingDetailStart = state => ({
  ...state,
  bookingDetailLoader: true,
});

const bookingDetailEnd = state => ({
  ...state,
  bookingDetailLoader: false,
});

const payRoomStart = state => ({
  ...state,
  payRoomLoading: true,
});

const payRoomEnd = state => ({
  ...state,
  payRoomLoading: false,
});

const feedLikedListLoadingStart = state => ({
  ...state,
  feedLikedListLoading: true,
});

const feedLikedListLoadingEnd = state => ({
  ...state,
  feedLikedListLoading: false,
});

const duplicateCheckStart = state => ({
  ...state,
  checkingEmailLoader: true,
});

const duplicateCheckEnd = state => ({
  ...state,
  checkingEmailLoader: false,
});
const feedViewCommentsStart = state => ({
  ...state,
  feedViewCommentsLoader: true,
});

const feedViewCommentsLoaderEnd = state => ({
  ...state,
  feedViewCommentsLoader: false,
});
const feedFollowLoaderStart = state => ({
  ...state,
  feedFollowLoading: true,
});

const feedFollowLoaderEnd = state => ({
  ...state,
  feedFollowLoading: false,
});

const feedFollowerDeleteLoadingStart = state => ({
  ...state,
  feedFollowerDeleteLoading: true,
});

const feedFollowerDeleteLoadingEnd = state => ({
  ...state,
  feedFollowerDeleteLoading: false,
});

const feedNearbyLoadingStart = state => ({
  ...state,
  feedNearbyLoading: true,
});

const feedNearbyLoadingEnd = state => ({
  ...state,
  feedNearbyLoading: false,
});

const recommedHotelsLoadingStart = state => ({
  ...state,
  recommedHotelsLoading: true,
});

const recommedHotelsLoadingEnd = state => ({
  ...state,
  recommedHotelsLoading: false,
});

const bestRatedHotelsLoadingStart = state => ({
  ...state,
  bestRatedHotelsLoading: true,
});

const bestRatedHotelsLoadingEnd = state => ({
  ...state,
  bestRatedHotelsLoading: false,
});

const ongoingEventsLoadingStart = state => ({
  ...state,
  onGoingEventLoading: true,
});

const ongoingEventsLoadingEnd = state => ({
  ...state,
  onGoingEventLoading: false,
});

const eventDetailLoadingStart = state => ({
  ...state,
  eventDetailLoading: true,
});

const eventDetailLoadingEnd = state => ({
  ...state,
  eventDetailLoading: false,
});

const travelRecommandedLoadingStart = state => ({
  ...state,
  recommandedTravelLoading: true,
});

const travelRecommandedLoadingEnd = state => ({
  ...state,
  recommandedTravelLoading: false,
});

const nearbyLoadingStart = state => ({
  ...state,
  nearbyHotelsLoading: true,
});

const nearbyLoadingEnd = state => ({
  ...state,
  nearbyHotelsLoading: false,
});

const detailHotelLoadingStart = state => ({
  ...state,
  recommandedDetailLoading: true,
});

const detailHotelLoadingEnd = state => ({
  ...state,
  recommandedDetailLoading: false,
});

const travelPackageLoadingStart = state => ({
  ...state,
  overseasPackagesLoading: true,
});

const travelPackageLoadingEnd = state => ({
  ...state,
  overseasPackagesLoading: false,
});

const packageDetailLoadingStart = state => ({
  ...state,
  packageDetailLoading: true,
});

const packageDetailLoadingEnd = state => ({
  ...state,
  packageDetailLoading: false,
});

const packagePaymentLoadingStart = state => ({
  ...state,
  packagePaymentLoading: true,
});

const packagePaymentLoadingEnd = state => ({
  ...state,
  packagePaymentLoading: false,
});

const noticeListLoadingStart = state => ({
  ...state,
  noticeListLoading: true,
});

const noticeListLoadingEnd = state => ({
  ...state,
  noticeListLoading: false,
});

const magazineListLoadingStart = state => ({
  ...state,
  noticeListLoading: true,
});

const magazineListLoadingEnd = state => ({
  ...state,
  noticeListLoading: false,
});

const noticeDetailLoadingStart = state => ({
  ...state,
  noticeDetailLoading: true,
});

const noticeDetailLoadingEnd = state => ({
  ...state,
  noticeDetailLoading: false,
});

const feedDetailLoadingStart = state => ({
  ...state,
  feedDetailLoading: true,
});

const feedDetailLoadingEnd = state => ({
  ...state,
  feedDetailLoading: false,
});

const specialListLoadingStart = state => ({
  ...state,
  noticeListLoading: true,
});

const specialListLoadingEnd = state => ({
  ...state,
  noticeListLoading: false,
});

const specialDetailsLoadingStart = state => ({
  ...state,
  noticeListLoading: true,
});

const specialDetailsLoadingEnd = state => ({
  ...state,
  noticeListLoading: false,
});

const joinEventLoadingStart = state => ({
  ...state,
  joinEventLoading: true,
});

const joinEventLoadingEnd = state => ({
  ...state,
  joinEventLoading: false,
});

const userEventsLoadingStart = state => ({
  ...state,
  eventsListLoading: true,
});

const userEventsLoadingEnd = state => ({
  ...state,
  eventsListLoading: false,
});

const deleteFeedLoadingStart = state => ({
  ...state,
  deleteFeedLoading: true,
});

const deleteFeedLoadingEnd = state => ({
  ...state,
  deleteFeedLoading: false,
});

const postReviewLoadingStart = state => ({
  ...state,
  reviewLoading: true,
});

const postReviewLoadingEnd = state => ({
  ...state,
  reviewLoading: false,
});

const reviewsListStart = state => ({
  ...state,
  reviewLoading: true,
});

const reviewsListEnd = state => ({
  ...state,
  reviewLoading: false,
});

const deleteReviewStart = state => ({
  ...state,
  deleteReviewLoading: true,
});

const deleteReviewEnd = state => ({
  ...state,
  deleteReviewLoading: false,
});
const ReviewInfoStart = state => ({
  ...state,
  ReviewInfoLoading: true,
});

const ReviewInfoEnd = state => ({
  ...state,
  ReviewInfoLoading: false,
});

const ReviewUpdateStart = state => ({
  ...state,
  reviewUpdateLoading: true,
});

const ReviewUpdateEnd = state => ({
  ...state,
  reviewUpdateLoading: false,
});

const CommentReportStart = state => ({
  ...state,
  commentReportLoading: true,
});

const CommentReportEnd = state => ({
  ...state,
  commentReportLoading: false,
});

export const HANDLERS = {
  [loginTypes.LOGIN_ACTION]: loginStateStart,
  [loginTypes.LOGIN_ACTION_SUCCESS]: loginStateEnd,
  [loginTypes.LOGIN_ACTION_FAILURE]: loginStateEnd,
  [joinTypes.USER_SIGN_UP]: joinStateStart,
  [joinTypes.USER_SIGN_UP_SUCCESS]: joinStateEnd,
  [joinTypes.USER_SIGN_UP_FAILURE]: joinStateEnd,
  [joinTypes.DUPLICATE]: duplicateCheckStart,
  [joinTypes.DUPLICATE_SUCCESS]: duplicateCheckEnd,
  [joinTypes.DUPLICATE_FAILURE]: duplicateCheckEnd,
  [hotelSearchTypes.FILTER_HOTEL]: hotelsListStart,
  [hotelSearchTypes.FILTER_HOTEL_SUCCESS]: hotelsListEnd,
  [hotelSearchTypes.FILTER_HOTEL_FAILURE]: hotelsListEnd,
  [myPageTypes.HOTEL_WISH_LIST]: hotelsListStart,
  [myPageTypes.HOTEL_WISH_LIST_SUCCESS]: hotelsListEnd,
  [myPageTypes.HOTEL_WISH_LIST_FAILURE]: hotelsListEnd,
  [hotelSearchTypes.FILTERS_LIST]: hotelSearchFiltersStart,
  [hotelSearchTypes.FILTERS_LIST_SUCCESS]: hotelSearchFiltersEnd,
  [hotelSearchTypes.FILTERS_LIST_FAILURE]: hotelSearchFiltersEnd,
  [hotelSearchTypes.CITIES_LIST]: hotelSearchCitiesStart,
  [hotelSearchTypes.CITIES_LIST_SUCCESS]: hotelSearchCitiesEnd,
  [hotelSearchTypes.CITIES_LIST_FAILURE]: hotelSearchCitiesEnd,
  [hotelSearchTypes.AUTO_COMPLETE_SEARCH]: autoSearchStart,
  [hotelSearchTypes.AUTO_COMPLETE_SEARCH_SUCCESS]: autoSearchEnd,
  [hotelSearchTypes.AUTO_COMPLETE_SEARCH_FAILURE]: autoSearchEnd,
  [hotelSearchTypes.AUTO_SEARCH_HISTORY]: searchHistoryStart,
  [hotelSearchTypes.AUTO_SEARCH_HISTORY_SUCCESS]: searchHistoryEnd,
  [hotelSearchTypes.AUTO_SEARCH_HISTORY_FAILURE]: searchHistoryEnd,

  // feedTypes
  [feedTypes.FEED_LIST_SEARCH_ACTION]: feedListSearchStart,
  [feedTypes.FEED_LIST_SEARCH_ACTION_SUCCESS]: feedListSearchEnd,
  [feedTypes.FEED_LIST_SEARCH_ACTION_FAILURE]: feedListSearchEnd,
  [feedTypes.FEED_VIEW_ACTION]: feedViewStart,
  [feedTypes.FEED_VIEW_ACTION_SUCCESS]: feedViewEnd,
  [feedTypes.FEED_VIEW_ACTION_FAILURE]: feedViewEnd,
  [feedTypes.FEED_VIEW_COMMENTS_ACTION]: feedViewCommentsStart,
  [feedTypes.FEED_VIEW_COMMENTS_ACTION_SUCCESS]: feedViewCommentsLoaderEnd,
  [feedTypes.FEED_VIEW_COMMENTS_ACTION_FAILURE]: feedViewCommentsLoaderEnd,
  [feedTypes.FEED_LIST_ACTION]: feedListStart,
  [feedTypes.FEED_LIST_ACTION_SUCCESS]: feedListEnd,
  [feedTypes.FEED_LIST_ACTION_FAILURE]: feedListEnd,
  [feedTypes.FEED_COMMENT_REPORT]: CommentReportStart,
  [feedTypes.FEED_COMMENT_REPORT_SUCCESS]: CommentReportEnd,
  [feedTypes.FEED_COMMENT_REPORT_FAILURE]: CommentReportEnd,

  [feedTypes.BEST_FEEDS]: feedListStart,
  [feedTypes.BEST_FEEDS_SUCCESS]: feedListEnd,
  [feedTypes.BEST_FEEDS_FAILURE]: feedListEnd,

  [feedTypes.FEED_FOLLOW]: feedFollowLoaderStart,
  [feedTypes.FEED_FOLLOW_SUCCESS]: feedFollowLoaderEnd,
  [feedTypes.FEED_FOLLOW_FAILURE]: feedFollowLoaderEnd,
  [feedTypes.FEED_FOLLOWER_DELETE]: feedFollowerDeleteLoadingStart,
  [feedTypes.FEED_FOLLOWER_DELETE_SUCCESS]: feedFollowerDeleteLoadingEnd,
  [feedTypes.FEED_FOLLOWER_DELETE_FAILURE]: feedFollowerDeleteLoadingEnd,
  [feedTypes.FEED_NEARBY]: feedNearbyLoadingStart,
  [feedTypes.FEED_NEARBY_SUCCESS]: feedNearbyLoadingEnd,
  [feedTypes.FEED_NEARBY_FAILURE]: feedNearbyLoadingEnd,

  [feedTypes.FEED_DETAIL]: feedDetailLoadingStart,
  [feedTypes.FEED_DETAIL_SUCCESS]: feedDetailLoadingEnd,
  [feedTypes.FEED_DETAIL_FAILURE]: feedDetailLoadingEnd,
  // hotelDetailTypes
  [hotelDetailTypes.HOTEL_DETAIL]: hotelDetailStart,
  [hotelDetailTypes.HOTEL_DETAIL_SUCCESS]: hotelDetailEnd,
  [hotelDetailTypes.HOTEL_DETAIL_FAILURE]: hotelDetailEnd,
  [hotelDetailTypes.HOLD_BOOKING]: makePaymentStart,
  [hotelDetailTypes.RESUME_BOOKING_SUCCESS]: makePaymentEnd,
  [hotelDetailTypes.RESUME_BOOKING_FAILURE]: makePaymentEnd,
  [hotelDetailTypes.BOOK_HOTEL]: bookHotelStart,
  [hotelDetailTypes.BOOK_HOTEL_SUCCESS]: bookHotelEnd,
  [hotelDetailTypes.BOOK_HOTEL_FAILURE]: bookHotelEnd,
  [myPageTypes.BOOKING_LIST]: bookingListStart,
  [myPageTypes.BOOKING_LIST_SUCCESS]: bookingListEnd,
  [myPageTypes.BOOKING_LIST_FAILURE]: bookingListEnd,
  [myPageTypes.DELETE_FEED]: deleteFeedLoadingStart,
  [myPageTypes.DELETE_FEED_SUCCESS]: deleteFeedLoadingEnd,
  [myPageTypes.DELETE_FEED_FAILURE]: deleteFeedLoadingEnd,
  [myPageTypes.USER_EVENTS]: userEventsLoadingStart,
  [myPageTypes.USER_EVENTS_SUCCESS]: userEventsLoadingEnd,
  [myPageTypes.USER_EVENTS_FAILURE]: userEventsLoadingEnd,
  [myPageTypes.REVIEWS_LIST]: reviewsListStart,
  [myPageTypes.REVIEWS_LIST_SUCCESS]: reviewsListEnd,
  [myPageTypes.REVIEWS_LIST_FAILURE]: reviewsListEnd,
  [myPageTypes.DELETE_REVIEW]: deleteReviewStart,
  [myPageTypes.DELETE_REVIEW_SUCCESS]: deleteReviewEnd,
  [myPageTypes.DELETE_REVIEW_FAILURE]: deleteReviewEnd,
  [myPageTypes.REVIEW_INFO]: ReviewInfoStart,
  [myPageTypes.REVIEW_INFO_SUCCESS]: ReviewInfoEnd,
  [myPageTypes.REVIEW_INFO_FAILURE]: ReviewInfoEnd,
  [myPageTypes.REVIEW_UPDATE]: ReviewUpdateStart,
  [myPageTypes.REVIEW_UPDATE_SUCCESS]: ReviewUpdateEnd,
  [myPageTypes.REVIEW_UPDATE_FAILURE]: ReviewUpdateEnd,
  [myPageTypes.MY_FEEDS_LIST]: myFeedListStart,
  [myPageTypes.MY_FEEDS_LIST_SUCCESS]: myFeedListEnd,
  [myPageTypes.MY_FEEDS_LIST_FAILURE]: myFeedListEnd,
  [feedTypes.FEED_LIKE_LIST]: feedLikedListLoadingStart,
  [feedTypes.FEED_LIKE_LIST_SUCCESS]: feedLikedListLoadingEnd,
  [feedTypes.FEED_LIKE_LIST_FAILURE]: feedLikedListLoadingEnd,
  [hotelDetailTypes.HOTEL_ROOMS]: fetchRoomStart,
  [hotelDetailTypes.HOTEL_ROOMS_SUCCESS]: fetchRoomEnd,
  [hotelDetailTypes.HOTEL_ROOMS_FAILURE]: fetchRoomEnd,
  [hotelDetailTypes.HOTEL_RATING]: fetchRatingStart,
  [hotelDetailTypes.HOTEL_RATING_SUCCESS]: fetchRatingEnd,
  [hotelDetailTypes.HOTEL_RATING_FAILURE]: fetchRatingEnd,
  [hotelDetailTypes.HOTEL_REVIEWS]: fetchReviewStart,
  [hotelDetailTypes.HOTEL_REVIEWS_SUCCESS]: fetchReViewEnd,
  [hotelDetailTypes.HOTEL_REVIEWS_FAILURE]: fetchReViewEnd,
  [hotelDetailTypes.BOOKING_CANCLE]: refundStart,
  [hotelDetailTypes.BOOKING_CANCLE_SUCCESS]: refundEnd,
  [hotelDetailTypes.BOOKING_CANCLE_FAILURE]: refundEnd,
  [hotelDetailTypes.BOOKING_VIEW]: bookingDetailStart,
  [hotelDetailTypes.BOOKING_VIEW_SUCCESS]: bookingDetailEnd,
  [hotelDetailTypes.BOOKING_VIEW_FAILURE]: bookingDetailEnd,
  [hotelDetailTypes.PAY_ROOM]: payRoomStart,
  [hotelDetailTypes.PAY_ROOM_SUCCESS]: payRoomEnd,
  [hotelDetailTypes.PAY_ROOM_FAILURE]: payRoomEnd,
  [hotelDetailTypes.POST_REVIEW]: postReviewLoadingStart,
  [hotelDetailTypes.POST_REVIEW_SUCCESS]: postReviewLoadingEnd,
  [hotelDetailTypes.POST_REVIEW_FAILURE]: postReviewLoadingEnd,
  //mainPage
  [mainPageTypes.RECOMMED_HOTEL]: recommedHotelsLoadingStart,
  [mainPageTypes.RECOMMED_HOTEL_SUCCESS]: recommedHotelsLoadingEnd,
  [mainPageTypes.RECOMMED_HOTEL_FAILURE]: recommedHotelsLoadingEnd,
  [mainPageTypes.BEST_RATED_HOTEL]: bestRatedHotelsLoadingStart,
  [mainPageTypes.BEST_RATED_HOTEL_SUCCESS]: bestRatedHotelsLoadingEnd,
  [mainPageTypes.BEST_RATED_HOTEL_FAILURE]: bestRatedHotelsLoadingEnd,
  [mainPageTypes.ONGOING_EVENTS]: ongoingEventsLoadingStart,
  [mainPageTypes.ONGOING_EVENTS_SUCCESS]: ongoingEventsLoadingEnd,
  [mainPageTypes.ONGOING_EVENTS_FAILURE]: ongoingEventsLoadingEnd,
  [mainPageTypes.EVENT_DETAIL]: eventDetailLoadingStart,
  [mainPageTypes.EVENT_DETAIL_SUCCESS]: eventDetailLoadingEnd,
  [mainPageTypes.EVENT_DETAIL_FAILURE]: eventDetailLoadingEnd,
  //Recommanded tour
  [recommandedTravelTypes.TRAVEL_LIST]: travelRecommandedLoadingStart,
  [recommandedTravelTypes.TRAVEL_LIST_SUCCESS]: travelRecommandedLoadingEnd,
  [recommandedTravelTypes.TRAVEL_LIST_FAILURE]: travelRecommandedLoadingEnd,
  [recommandedTravelTypes.NEARBY_HOTELS]: nearbyLoadingStart,
  [recommandedTravelTypes.NEARBY_HOTELS_SUCCESS]: nearbyLoadingEnd,
  [recommandedTravelTypes.NEARBY_HOTELS_FAILURE]: nearbyLoadingEnd,
  [recommandedTravelTypes.DETAIL_HOTEL]: detailHotelLoadingStart,
  [recommandedTravelTypes.DETAIL_HOTEL_SUCCESS]: detailHotelLoadingEnd,
  [recommandedTravelTypes.DETAIL_HOTEL_FAILURE]: detailHotelLoadingEnd,

  //Overseas Travels
  [overseasTravelTypes.TRAVEL_PACKAGE]: travelPackageLoadingStart,
  [overseasTravelTypes.TRAVEL_PACKAGE_SUCCESS]: travelPackageLoadingEnd,
  [overseasTravelTypes.TRAVEL_PACKAGE_FAILURE]: travelPackageLoadingEnd,
  [overseasTravelTypes.PACKAGE_DETAIL]: packageDetailLoadingStart,
  [overseasTravelTypes.PACKAGE_DETAIL_SUCCESS]: packageDetailLoadingEnd,
  [overseasTravelTypes.PACKAGE_DETAIL_FAILURE]: packageDetailLoadingEnd,
  [overseasTravelTypes.PACKAGE_PAYMENT]: packagePaymentLoadingStart,
  [overseasTravelTypes.PACKAGE_PAYMENT_SUCCESS]: packagePaymentLoadingEnd,
  [overseasTravelTypes.PACKAGE_PAYMENT_FAILURE]: packagePaymentLoadingEnd,

  //Community
  [communityTypes.NOTICE_LIST]: noticeListLoadingStart,
  [communityTypes.NOTICE_LIST_SUCCESS]: noticeListLoadingEnd,
  [communityTypes.NOTICE_LIST_FAILURE]: noticeListLoadingEnd,
  [communityTypes.NOTICE_DETAIL]: noticeDetailLoadingStart,
  [communityTypes.NOTICE_DETAIL_SUCCESS]: noticeDetailLoadingEnd,
  [communityTypes.NOTICE_DETAIL_FAILURE]: noticeDetailLoadingEnd,
  [communityTypes.MAGAZINE_LIST]: magazineListLoadingStart,
  [communityTypes.MAGAZINE_LIST_SUCCESS]: magazineListLoadingEnd,
  [communityTypes.MAGAZINE_LIST_FAILURE]: magazineListLoadingEnd,
  [communityTypes.SPECIAL_LIST]: specialListLoadingStart,
  [communityTypes.SPECIAL_LIST_SUCCESS]: specialListLoadingEnd,
  [communityTypes.SPECIAL_LIST_FAILURE]: specialListLoadingEnd,
  [communityTypes.SPECIAL_DETAIL]: specialDetailsLoadingStart,
  [communityTypes.SPECIAL_DETAIL_SUCCESS]: specialDetailsLoadingEnd,
  [communityTypes.SPECIAL_DETAIL_FAILURE]: specialDetailsLoadingEnd,
  [communityTypes.JOIN_EVENT]: joinEventLoadingStart,
  [communityTypes.JOIN_EVENT_SUCCESS]: joinEventLoadingEnd,
  [communityTypes.JOIN_EVENT_FAILURE]: joinEventLoadingEnd,
};
export default createReducer(INITIAL_STATE, HANDLERS);
