import {call, put, select, takeEvery} from 'redux-saga/effects';
import NavigationService from '../../../navigations/NavigationService';
import {
  getFeedFavorite,
  getFeedList,
  getFeedListSearch,
  getFeedNearby,
  getFeedView,
  getFeedViewComments,
  getFeedWriteComments,
  getBestFeeds,
  deleteComment,
  updateComment,
  feedFollow,
  yourFeedList,
  getFeedLinked,
  feedLikeListApi,
  feedDetailApi,
  themeApi,
  commentReportApi,
} from './feed.api';
import {feedCreators, feedTypes} from './feed.action';

export function* watchFeed() {
  yield takeEvery(feedTypes.FEED_LIST_ACTION, getFeedListApi);
  yield takeEvery(feedTypes.FEED_DETAIL, getFeedDetail);
  yield takeEvery(feedTypes.FEED_VIEW_ACTION, getFeedViewApi);
  yield takeEvery(feedTypes.FEED_VIEW_COMMENTS_ACTION, getFeedViewCommentsApi);
  yield takeEvery(feedTypes.FEED_WRITE_COMMENTS, getFeedWriteCommentsApi);
  yield takeEvery(feedTypes.FEED_LIST_SEARCH_ACTION, getFeedListSearchApi);
  yield takeEvery(feedTypes.FEED_FAVORITE, getFeedFavoriteApi);
  yield takeEvery(feedTypes.FEED_LIST_FAVORITE, getFeedListFavoriteApi);
  yield takeEvery(feedTypes.FEED_NEARBY, getFeedNearbyApi);
  yield takeEvery(feedTypes.BEST_FEEDS, getBestFeedsApi);
  yield takeEvery(feedTypes.FEED_DELETE_COMMENTS, DeleteCommtet);
  yield takeEvery(feedTypes.FEED_UPDATE_COMMENTS, UpdateCommtet);
  yield takeEvery(feedTypes.FEED_FOLLOW, feedFollows);
  yield takeEvery(feedTypes.FEED_FOLLOWER_DELETE, getFeedFollowerDelete);
  yield takeEvery(feedTypes.FEED_YOUR_LIST, getFeedYourList);
  yield takeEvery(feedTypes.FEED_LINKED, getFeedLinkeds);
  yield takeEvery(feedTypes.FEED_LIKE_LIST, getFeedLikeList);
  yield takeEvery(feedTypes.FEED_THEME, getFeedTheme);
  yield takeEvery(feedTypes.FEED_COMMENT_REPORT, postFeedCommentReport);
}

function* getFeedListApi(action) {
  try {
    const response = yield call(getFeedList, action.params.data);

    yield put(
      feedCreators.feedListActionSuccess({
        response: response?.data,
        concat: action?.params?.data?.concat,
      }),
    );
  } catch (error) {
    yield put(feedCreators.feedListActionFailure(error));
  }
}

function* getFeedViewCommentsApi(action) {
  try {
    const response = yield call(getFeedViewComments, action.params.data);
    yield put(feedCreators.feedViewCommentsActionSuccess(response?.data));
  } catch (error) {
    yield put(feedCreators.feedViewCommentsActionFailure(error));
  }
}

function* getFeedViewApi({params}) {
  try {
    params?.data?.concat ? null : yield put(feedCreators.emptyFeedView());
    const response = yield call(getFeedView, params?.data);

    yield put(
      feedCreators.feedViewActionSuccess({
        response: response?.data,
        concat: params?.data?.concat,
      }),
    );
  } catch (error) {
    yield put(feedCreators.feedViewActionFailure(error));
  }
}
function* getFeedDetail(action) {
  try {
    console.log('xx--saga action call', action?.params);
    const response = yield call(feedDetailApi, action.params);
    console.log('xx--saga action response', response?.data);

    yield put(feedCreators.feedDetailSuccess(response));
  } catch (error) {
    yield put(feedCreators.feedDetailFailure(error));
  }
}
function* getFeedWriteCommentsApi(action) {
  try {
    const response = yield call(getFeedWriteComments, action?.params);

    yield put(feedCreators.feedWriteCommentsSuccess(response?.data));
    if (action?.params?.body?.feed_id) {
      yield put(
        feedCreators.feedViewCommentsAction({
          data: {feedId: action?.params?.body?.feed_id},
        }),
      );
    }
  } catch (error) {
    yield put(feedCreators.feedWriteCommentsFailure(error));
  }
}
function* getFeedListSearchApi(action) {
  try {
    const response = yield call(getFeedListSearch, action.params.data);

    yield put(feedCreators.feedListSearchActionSuccess(response?.data));
  } catch (error) {
    yield put(feedCreators.feedListSearchActionFailure(error));
  }
}
function* getFeedFavoriteApi(action) {
  try {
    const response = yield call(getFeedFavorite, action.params.data);

    yield put(feedCreators.feedFavoriteSuccess(response?.data));
  } catch (error) {
    yield put(feedCreators.feedFavoriteFailure(error));
  }
}

function* getFeedListFavoriteApi(action) {
  try {
    const response = yield call(getFeedFavorite, action.params.data);
    yield put(feedCreators.feedListFavoriteSuccess(response?.data));
  } catch (error) {
    yield put(feedCreators.feedListFavoriteFailure(error));
  }
}

function* getFeedNearbyApi(action) {
  try {
    const response = yield call(getFeedNearby, action?.params);

    yield put(feedCreators.feedNearbySuccess(response?.data));
  } catch (error) {
    yield put(feedCreators.feedNearbyFailure(error));
  }
}

function* getBestFeedsApi(action) {
  try {
    const response = yield call(getBestFeeds, action?.params?.data);
    yield put(feedCreators.bestFeedsSuccess(response?.data));
  } catch (error) {
    yield put(feedCreators.bestFeedsFailure(error));
  }
}

function* DeleteCommtet(action) {
  try {
    const response = yield call(deleteComment, action.params);
    yield put(feedCreators.feedDeleteCommentsSuccess(response?.data));
    yield put(
      feedCreators.feedViewCommentsAction({
        data: {feedId: action?.params?.itemId},
      }),
    );
  } catch (error) {
    yield put(feedCreators.feedListSearchActionFailure(error));
  }
}

function* UpdateCommtet(action) {
  try {
    const response = yield call(updateComment, action?.params.body);
    yield put(feedCreators.feedUpdateCommentsSuccess(response?.data));
    yield put(
      feedCreators.feedViewCommentsAction({
        data: {feedId: action?.params?.body?.itemId},
      }),
    );
  } catch (error) {
    yield put(feedCreators.feedListSearchActionFailure(error));
  }
}

function* feedFollows(action) {
  try {
    const response = yield call(feedFollow, action?.params);
    yield put(feedCreators.feedFollowSuccess(response));
  } catch (error) {
    yield put(feedCreators.feedFollowFailure(error));
  }
}

function* getFeedFollowerDelete(action) {
  try {
    const response = yield call(feedFollow, action.params);
    yield put(feedCreators.feedFollowerDeleteSuccess(response?.data));
  } catch (error) {
    yield put(feedCreators.feedFollowerDeleteFailure(error));
  }
}

function* getFeedYourList(action) {
  try {
    const response = yield call(yourFeedList, action.params);
    yield put(feedCreators.feedYourListSuccess(response?.data));
  } catch (error) {
    yield put(feedCreators.feedYourListFailure(error));
  }
}

function* getFeedLinkeds(action) {
  try {
    const response = yield call(getFeedLinked, action.params);
    yield put(feedCreators.feedLinkedSuccess(response?.data));
  } catch (error) {
    yield put(feedCreators.feedLinkedFailure(error));
  }
}

function* getFeedLikeList(action) {
  try {
    const response = yield call(feedLikeListApi, action.params);
    yield put(feedCreators.feedLikeListSuccess(response?.data));
  } catch (error) {
    yield put(feedCreators.feedLikeListFailure(error));
  }
}

function* getFeedTheme(action) {
  try {
    const response = yield call(themeApi, action.params);
    yield put(feedCreators.feedThemeSuccess(response?.data));
  } catch (error) {
    yield put(feedCreators.feedThemeFailure(error));
  }
}

function* postFeedCommentReport(action) {
  try {
    const response = yield call(commentReportApi, action.params);
    yield put(feedCreators.feedCommentReportSuccess(response?.data));
  } catch (error) {
    yield put(feedCreators.feedCommentReportFailure(error));
  }
}
