import {call, put, takeEvery} from 'redux-saga/effects';
import {hotelSearchTypes, hotelSearchCreators} from './hotelSearch.action';
import {
  getFilteredHotels,
  getAutoSearch,
  getCountries,
  getCities,
  getFiltersApi,
  quickFiltersApi,
  getHistorySearch,
} from './hotelSearch.api';

export function* watchHotelSearch() {
  yield takeEvery(hotelSearchTypes.FILTER_HOTEL, getHotels);
  yield takeEvery(hotelSearchTypes.AUTO_COMPLETE_SEARCH, getSearchResults);
  yield takeEvery(hotelSearchTypes.AUTO_SEARCH_HISTORY, getSearchHistory);
  yield takeEvery(hotelSearchTypes.COUNTRIES_LIST, getCountriesList);
  yield takeEvery(hotelSearchTypes.CITIES_LIST, getCitiesList);
  yield takeEvery(hotelSearchTypes.FILTERS_LIST, getFiltersList);
  yield takeEvery(hotelSearchTypes.QUICK_FILTERS, getQuickFilters);
}
function* getHotels(action) {
  try {
    const response = yield call(getFilteredHotels, action?.params);

    if (response?.data?.messageCode === 200) {
      yield put(hotelSearchCreators.filterParams(action?.params));
    }
    yield put(
      hotelSearchCreators.filterHotelSuccess({
        response: response?.data,
        concat: action?.params.concat,
      }),
    );
  } catch (error) {
    yield put(hotelSearchCreators.filterHotelFailure(error));
  }
}

function* getSearchResults(action) {
  try {
    const response = yield call(getAutoSearch, action?.params);

    yield put(hotelSearchCreators.autoCompleteSearchSuccess(response?.data));
  } catch (error) {
    yield put(hotelSearchCreators.autoCompleteSearchFailure(error));
  }
}

function* getSearchHistory(action) {
  try {
    const response = yield call(getHistorySearch, action?.params);
    yield put(hotelSearchCreators.autoSearchHistorySuccess(response?.data));
  } catch (error) {
    yield put(hotelSearchCreators.autoSearchHistoryFailure(error));
  }
}

function* getCountriesList(action) {
  try {
    const response = yield call(getCountries, action?.params);
    yield put(hotelSearchCreators.countriesListSuccess(response?.data));
  } catch (error) {
    yield put(hotelSearchCreators.countriesListFailure(error));
  }
}

function* getCitiesList(action) {
  try {
    const response = yield call(getCities, action?.params);
    yield put(hotelSearchCreators.citiesListSuccess(response?.data));
  } catch (error) {
    yield put(hotelSearchCreators.citiesListFailure(error));
  }
}

function* getFiltersList(action) {
  try {
    const response = yield call(getFiltersApi, action?.params);
    yield put(hotelSearchCreators.filtersListSuccess(response?.data));
  } catch (error) {
    yield put(hotelSearchCreators.filtersListFailure(error));
  }
}

function* getQuickFilters(action) {
  try {
    const response = yield call(quickFiltersApi, action?.params);

    yield put(hotelSearchCreators.quickFiltersSuccess(response?.data));
  } catch (error) {
    yield put(hotelSearchCreators.quickFiltersFailure(error));
  }
}
