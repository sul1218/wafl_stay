import {createReducer} from 'reduxsauce';
import initialStates from '../../../redux/store/initialStates';
import {hotelSearchTypes} from './hotelSearch.action';
import {resetTypes} from '../../../redux/action/reset.action';

export const INITIAL_STATE = initialStates.hotels;

const filterHotelSuccess = (state, {info}) => {
  return {
    ...state,
    hotelsList: info.concat
      ? [...state.hotelsList, ...info?.response?.data?.dataList]
      : info?.response?.data?.dataList,
    hotelsListResponse: info?.response?.data,
  };
};

const autoCompleteSearchSuccess = (state, {info}) => ({
  ...state,
  autoSearch: info?.data?.dataList,
});

const autoSearchHistorySuccess = (state, {info}) => ({
  ...state,
  autoSearchHistory: info?.data?.dataList,
});

const countriesListSuccess = (state, {info}) => ({
  ...state,
  countries: info?.data?.dataList,
});

const citiesListSuccess = (state, {info}) => ({
  ...state,
  cities: info?.data?.dataList,
});

const filtersListSuccess = (state, {info}) => ({
  ...state,
  searchFilters: info?.data?.dataList,
});

const filterParams = (state, {info}) => ({
  ...state,
  hotelSearchParams: info?.api_body,
});

const searchParams = (state, {info}) => {
  return {
    ...state,
    paramsForSearch: info,
  };
};
const roomsCondition = (state, {info}) => ({
  ...state,
  roomSearched: info,
});

const quickFiltersSuccess = (state, {info}) => ({
  ...state,
  quickSearchFilters: info?.data?.dataList,
});

const clearAutoSearchState = state => ({
  ...state,
  autoSearch: {},
});

const roomsInfo = (state, {info}) => ({
  ...state,
  rooms: info,
});

const checkInDate = (state, {info}) => {
  return {
    ...state,
    checkInDat: info,
  };
};

const checkOutDate = (state, {info}) => {
  return {
    ...state,
    checkOutDat: info,
  };
};

const resetHotelSearchParams = state => {
  return {
    ...state,
    checkInDat: '',
    checkOutDat: '',
    paramsForSearch: {},
    roomSearched: [
      {
        id: 1,
        roomNumber: 1,
        adult: 2,
        childs: [],
      },
    ],
    rooms: [
      {
        adult: 2,
      },
    ],
  };
};

// const resetStates = () => INITIAL_STATE;

export const HANDLERS = {
  [hotelSearchTypes.FILTER_HOTEL_SUCCESS]: filterHotelSuccess,
  [hotelSearchTypes.FILTER_PARAMS]: filterParams,
  [hotelSearchTypes.ROOMS_CONDITION]: roomsCondition,
  [hotelSearchTypes.AUTO_COMPLETE_SEARCH_SUCCESS]: autoCompleteSearchSuccess,
  [hotelSearchTypes.AUTO_SEARCH_HISTORY_SUCCESS]: autoSearchHistorySuccess,
  [hotelSearchTypes.COUNTRIES_LIST_SUCCESS]: countriesListSuccess,
  [hotelSearchTypes.CITIES_LIST_SUCCESS]: citiesListSuccess,
  [hotelSearchTypes.FILTERS_LIST_SUCCESS]: filtersListSuccess,
  [hotelSearchTypes.QUICK_FILTERS_SUCCESS]: quickFiltersSuccess,
  [hotelSearchTypes.CLEAR_AUTO_SEARCH_STATE]: clearAutoSearchState,
  [hotelSearchTypes.SEARCH_PARAMS]: searchParams,
  [hotelSearchTypes.ROOMS_INFO]: roomsInfo,
  [hotelSearchTypes.CHECK_IN_DATE]: checkInDate,
  [hotelSearchTypes.CHECK_OUT_DATE]: checkOutDate,
  [hotelSearchTypes.RESET_HOTEL_SEARCH_PARAMS]: resetHotelSearchParams,

  // [resetTypes.RESET_STATES]: resetStates,
};

export default createReducer(INITIAL_STATE, HANDLERS);
