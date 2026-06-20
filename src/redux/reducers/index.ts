import {combineReducers} from 'redux';
import menuReducers from '../../screen/inc/menu/redux/menu.reducers';
import loginReducers from '../../screen/Member/Login/redux/login.reducers';
import joinReducers from '../../screen/Member/Join/redux/join.reducers';
import loadingStatesReducers from './loading.states.reducers';
import feedReducers from '../../screen/Feed/redux/feed.reducers';
import hotelSearchReducers from '../../screen/Search/redux/hotelSearch.reducers';
import hotelDetailReducers from '../../screen/Reserve/HotelDetail/redux/hotelDetail.reducers';
import mainPageReducers from '../../screen/main/redux/mainPage.reducers';
import myPageReducers from '../../screen/Mypage/redux/myPage.reducers';
import recommandedTravelReducers from '../../screen/Recommend/redux/recommandedTravel.reducers';
import overseasTravelReducers from '../../screen/Overseas/redux/overseasTravel.reducers';
import communityReducers from '../../screen/Community/redux/community.reducers';

const rootReducer = combineReducers({
  menu: menuReducers,
  user: loginReducers,
  join: joinReducers,
  hotelsList: hotelSearchReducers,
  hotelDetail: hotelDetailReducers,
  loadingStates: loadingStatesReducers,
  feedStates: feedReducers,
  mainPage: mainPageReducers,
  userPage: myPageReducers,
  recommandedTravels: recommandedTravelReducers,
  overseasTravels: overseasTravelReducers,
  community: communityReducers,
});

export default rootReducer;
