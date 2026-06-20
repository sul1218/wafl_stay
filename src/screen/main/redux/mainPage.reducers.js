import {createReducer} from 'reduxsauce';
import initialStates from '../../../redux/store/initialStates';
import {mainPageTypes} from './mainPage.action';
import {resetTypes} from '../../../redux/action/reset.action';

export const INITIAL_STATE = initialStates.mainPageData;

const bestHotelsSuccess = (state, {info}) => ({
  ...state,
  bestHotels: info?.data?.dataList,
});

const recentHotelsSuccess = (state, {info}) => ({
  ...state,
  recentHotels: info?.data?.dataList,
});

const favourHotelSuccess = (state, {info}) => {
  return {
    ...state,
    recentHotels: state.recentHotels.map(item =>
      item.hotel_id == info?.hotel_id
        ? {...item, this_favor: !item.this_favor}
        : item,
    ),
  };
};

const favourBestHotelSuccess = (state, {info}) => {
  return {
    ...state,
    bestHotels: state.bestHotels.map(item =>
      item.hotel_id == info?.hotel_id
        ? {...item, this_favor: !item.this_favor}
        : item,
    ),
  };
};

const topHotelSuccess = (state, {info}) => {
  return {
    ...state,
    topHotel: info?.data,
  };
};
const recommedHotelSuccess = (state, {info}) => {
  return {
    ...state,
    recommedHotels: info?.data,
  };
};
const bestRatedHotelSuccess = (state, {info}) => {
  return {
    ...state,
    bestRatedHotels: info?.data,
  };
};

const ongoingEventsSuccess = (state, {info}) => {
  return {
    ...state,
    currentEvents: info?.data,
  };
};

const eventDetailSuccess = (state, {info}) => {
  return {
    ...state,
    eventDetail: info?.data,
  };
};

const resetStates = () => INITIAL_STATE;

export const HANDLERS = {
  [mainPageTypes.BEST_HOTELS_SUCCESS]: bestHotelsSuccess,
  [mainPageTypes.RECENT_HOTELS_SUCCESS]: recentHotelsSuccess,
  [mainPageTypes.FAVOUR_HOTEL_SUCCESS]: favourHotelSuccess,
  [mainPageTypes.FAVOUR_BEST_HOTEL_SUCCESS]: favourBestHotelSuccess,
  [mainPageTypes.TOP_HOTEL_SUCCESS]: topHotelSuccess,
  [mainPageTypes.RECOMMED_HOTEL_SUCCESS]: recommedHotelSuccess,
  [mainPageTypes.BEST_RATED_HOTEL_SUCCESS]: bestRatedHotelSuccess,
  [mainPageTypes.ONGOING_EVENTS_SUCCESS]: ongoingEventsSuccess,
  [mainPageTypes.EVENT_DETAIL_SUCCESS]: eventDetailSuccess,
  // [resetTypes.RESET_STATES]: resetStates,
};

export default createReducer(INITIAL_STATE, HANDLERS);
