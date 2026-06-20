import {createActions} from 'reduxsauce';

const {Types, Creators} = createActions({
  feedListAction: ['params'],
  feedListActionSuccess: ['info'],
  feedListActionFailure: ['error'],

  feedDetail: ['params'],
  feedDetailSuccess: ['info'],
  feedDetailFailure: ['error'],

  feedViewAction: ['params'],
  feedViewActionSuccess: ['info'],
  feedViewActionFailure: ['error'],

  feedViewCommentsAction: ['params'],
  feedViewCommentsActionSuccess: ['info'],
  feedViewCommentsActionFailure: ['error'],

  feedWriteComments: ['params'],
  feedWriteCommentsSuccess: ['info'],
  feedWriteCommentsFailure: ['error'],

  feedListSearchAction: ['params'],
  feedListSearchActionSuccess: ['info'],
  feedListSearchActionFailure: ['error'],

  feedFavorite: ['params'],
  feedFavoriteSuccess: ['info'],
  feedFavoriteFailure: ['error'],

  feedListFavorite: ['params'],
  feedListFavoriteSuccess: ['info'],
  feedListFavoriteFailure: ['error'],

  feedNearby: ['params'],
  feedNearbySuccess: ['info'],
  feedNearbyFailure: ['error'],

  bestFeeds: ['params'],
  bestFeedsSuccess: ['info'],
  bestFeedsFailure: ['error'],

  videoPlayed: ['params'],
  emptyFeedView: ['info'],

  feedDeleteComments: ['params'],
  feedDeleteCommentsSuccess: ['info'],
  feedDeleteCommentsFailure: ['error'],

  feedUpdateComments: ['params'],
  feedUpdateCommentsSuccess: ['info'],
  feedUpdateCommentsFailure: ['error'],

  feedFollow: ['params'],
  feedFollowSuccess: ['info'],
  feedFollowFailure: ['error'],

  feedFollowerDelete: ['params'],
  feedFollowerDeleteSuccess: ['info'],
  feedFollowerDeleteFailure: ['error'],

  feedYourList: ['params'],
  feedYourListSuccess: ['info'],
  feedYourListFailure: ['error'],

  feedLinked: ['params'],
  feedLinkedSuccess: ['info'],
  feedLinkedFailure: ['error'],

  feedLikeList: ['params'],
  feedLikeListSuccess: ['info'],
  feedLikeListFailure: ['error'],

  feedTheme: ['params'],
  feedThemeSuccess: ['info'],
  feedThemeFailure: ['error'],

  emptyFeedDetail: ['info'],

  feedCommentReport: ['params'],
  feedCommentReportSuccess: ['info'],
  feedCommentReportFailure: ['error'],
});

export const feedTypes = Types;
export const feedCreators = Creators;
