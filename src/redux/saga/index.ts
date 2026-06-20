import {all} from 'redux-saga/effects';
import {watchLogin} from '../../screen/Member/Login/redux/login.saga';
import {watchJoin} from '../../screen/Member/Join/redux/join.saga';
import {watchHotelSearch} from '../../screen/Search/redux/hotelSearch.saga';
import {watchHotelDetail} from '../../screen/Reserve/HotelDetail/redux/hotelDetail.saga';
import {watchFeed} from '../../screen/Feed/redux/feed.saga';
import {watchMainPage} from '../../screen/main/redux/mainPage.saga';
import {watchMyPage} from '../../screen/Mypage/redux/myPage.saga';
import {watchRecommandedTravel} from '../../screen/Recommend/redux/recommandedTravel.saga';
import {watchOverseasTravel} from '../../screen/Overseas/redux/overseasTravel.saga';
import {watchCommunity} from '../../screen/Community/redux/community.saga';

export function* rootSaga() {
  yield all([
    watchLogin(),
    watchJoin(),
    watchHotelSearch(),
    watchHotelDetail(),
    watchFeed(),
    watchMainPage(),
    watchMyPage(),
    watchRecommandedTravel(),
    watchOverseasTravel(),
    watchCommunity(),
  ]);
}
