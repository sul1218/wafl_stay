import {createActions} from 'reduxsauce';

const {Types, Creators} = createActions({
  filterHotel: ['params'],
  filterHotelSuccess: ['info'],
  filterHotelFailure: ['error'],

  autoCompleteSearch: ['params'],
  autoCompleteSearchSuccess: ['info'],
  autoCompleteSearchFailure: ['error'],

  autoSearchHistory: ['params'],
  autoSearchHistorySuccess: ['info'],
  autoSearchHistoryFailure: ['error'],

  countriesList: ['params'],
  countriesListSuccess: ['info'],
  countriesListFailure: ['error'],

  citiesList: ['params'],
  citiesListSuccess: ['info'],
  citiesListFailure: ['error'],

  filtersList: ['params'],
  filtersListSuccess: ['info'],
  filtersListFailure: ['error'],

  quickFilters: ['params'],
  quickFiltersSuccess: ['info'],
  quickFiltersFailure: ['error'],

  filterParams: ['info'],
  searchParams: ['info'],
  filtersKey: ['info'],
  roomsCondition: ['info'],

  roomsInfo: ['info'],
  checkInDate: ['info'],
  checkOutDate: ['info'],

  clearAutoSearchState: [],
  resetHotelSearchParams: [],
});

export const hotelSearchTypes = Types;
export const hotelSearchCreators = Creators;
