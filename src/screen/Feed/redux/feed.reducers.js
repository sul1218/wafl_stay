import {createReducer} from 'reduxsauce';
import initialStates from '../../../redux/store/initialStates';
import {feedTypes} from './feed.action';
import {resetTypes} from '../../../redux/action/reset.action';

export const INITIAL_STATE = initialStates.feedStates;

const feedListActionSuccess = (state, {info}) => {
  return {
    ...state,
    feedList: info.concat
      ? [...state.feedList, ...info?.response?.dataList]
      : info?.response?.dataList,
    feedListResponse: info?.response,

    feedView: [],
  };
};
const feedViewActionSuccess = (state, {info}) => {
  console.log('xxxx--info?.response?.dataList,', info?.concat);

  return {
    ...state,
    feedView: info?.concat
      ? [...state.feedView, ...info?.response?.dataList]
      : info?.response?.dataList,
    feedViewResponse: info?.response,

    videoLoading: false,
  };
};

const feedViewCommentsActionSuccess = (state, {info}) => ({
  ...state,
  feedViewComments: info,
});

const feedWriteCommentsSuccess = (state, action) => {
  return {
    ...state,
    feedWriteComments: action.info,
  };
};
const feedListSearchActionSuccess = (state, {info}) => {
  return {
    ...state,
    feedList: info?.dataList,
    feedListResponse: info,

    feedView: [],

    feedListSearch: info,
  };
};

const feedFavoriteSuccess = (state, {info}) => {
  return {
    ...state,
    // feedFavorite: info,
    feedView: state.feedView.map(item =>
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

const feedListFavoriteSuccess = (state, {info}) => {
  return {
    ...state,
    feedList: state.feedList.map(item =>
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

const feedNearbySuccess = (state, {info}) => {
  return {
    ...state,
    feedNearbyHotels: info,
  };
};

const bestFeedsSuccess = (state, {info}) => {
  return {
    ...state,
    feedList: info?.data?.dataList,
    feedView: [],
  };
};

const feedVideoPlayed = (state, {params}) => {
  return {
    ...state,
    videoPlaying: params,
  };
};

const emptyFeedView = (state, {info}) => ({
  ...state,
  feedView: [],
});

const feedDeleteCommentsSuccess = (state, {info}) => ({
  ...state,
  feedDelete: info,
});

const feedUpdateCommentsSuccess = (state, {info}) => ({
  ...state,
  feedUpdate: info,
});
const feedFollowSuccess = (state, {info}) => {
  return {
    ...state,
    // feedFollowers: info,
    feedView: state.feedView.map(item =>
      item?.feed_writer?.user_seq == info?.data?.follow_user_seq
        ? {
            ...item,
            this_follow: !item.this_follow,
          }
        : item,
    ),
  };
};
const feedFollowerDeleteSuccess = (state, {info}) => {
  return {
    ...state,
    feedView: state.feedView.map(item =>
      item?.feed_writer?.user_seq == info?.data?.follow_user_seq
        ? {
            ...item,
            this_follow: !item.this_follow,
          }
        : item,
    ),
  };
};
const feedYourListSuccess = (state, {info}) => {
  return {
    ...state,
    feedYourList: info,
    feedDetail: {},
  };
};
const feedLinkedSuccess = (state, {info}) => {
  return {
    ...state,
    feedLinked: info,
  };
};

const feedLikeListSuccess = (state, {info}) => {
  return {
    ...state,
    feedList: info?.data?.dataList,
    feedListResponse: info,
  };
};

const feedDetailSuccess = (state, {info}) => {
  return {
    ...state,
    feedDetail: info,
  };
};

const emptyFeedDetail = (state, {info}) => {
  return {
    ...state,
    feedDetail: {},
  };
};

const feedThemeSuccess = (state, {info}) => {
  return {
    ...state,
    feedThemes: info,
  };
};

const feedCommentReportSuccess = (state, {info}) => {
  return {
    ...state,
    feedCommentReport: info,
  };
};

// const resetStates = () => INITIAL_STATE;
export const HANDLERS = {
  [feedTypes.FEED_LIST_ACTION_SUCCESS]: feedListActionSuccess,
  [feedTypes.FEED_VIEW_ACTION_SUCCESS]: feedViewActionSuccess,
  [feedTypes.FEED_VIEW_COMMENTS_ACTION_SUCCESS]: feedViewCommentsActionSuccess,
  [feedTypes.FEED_WRITE_COMMENTS_SUCCESS]: feedWriteCommentsSuccess,
  [feedTypes.FEED_LIST_SEARCH_ACTION_SUCCESS]: feedListSearchActionSuccess,
  [feedTypes.FEED_FAVORITE_SUCCESS]: feedFavoriteSuccess,
  [feedTypes.FEED_LIST_FAVORITE_SUCCESS]: feedListFavoriteSuccess,
  [feedTypes.FEED_NEARBY_SUCCESS]: feedNearbySuccess,
  [feedTypes.VIDEO_PLAYED]: feedVideoPlayed,
  [feedTypes.BEST_FEEDS_SUCCESS]: bestFeedsSuccess,
  [feedTypes.EMPTY_FEED_VIEW]: emptyFeedView,
  [feedTypes.FEED_DELETE_COMMENTS_SUCCESS]: feedDeleteCommentsSuccess,
  [feedTypes.FEED_UPDATE_COMMENTS_SUCCESS]: feedUpdateCommentsSuccess,
  [feedTypes.FEED_FOLLOW_SUCCESS]: feedFollowSuccess,
  [feedTypes.FEED_FOLLOWER_DELETE_SUCCESS]: feedFollowerDeleteSuccess,
  [feedTypes.FEED_YOUR_LIST_SUCCESS]: feedYourListSuccess,
  [feedTypes.FEED_LIKE_LIST_SUCCESS]: feedLikeListSuccess,
  [feedTypes.FEED_LINKED_SUCCESS]: feedLinkedSuccess,
  [feedTypes.FEED_DETAIL_SUCCESS]: feedDetailSuccess,
  [feedTypes.FEED_THEME_SUCCESS]: feedThemeSuccess,
  [feedTypes.EMPTY_FEED_DETAIL]: emptyFeedDetail,
  [feedTypes.FEED_COMMENT_REPORT_SUCCESS]: feedCommentReportSuccess,

  // [resetTypes.RESET_STATES]: resetStates,
};

export default createReducer(INITIAL_STATE, HANDLERS);
