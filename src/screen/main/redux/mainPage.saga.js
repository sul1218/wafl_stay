import {call, put, takeEvery} from 'redux-saga/effects';
import {mainPageCreators, mainPageTypes} from './mainPage.action';
import {
  getBestHotels,
  getBestRatedHotels,
  getRecentViewedHotels,
  getRecommedHotels,
  getTopHotels,
  toggleHotelFavour,
  getOnGoingEvents,
  getEventDetails,
} from './mainPage.api';

export function* watchMainPage() {
  yield takeEvery(mainPageTypes.BEST_HOTELS, getBestHotelsApi);
  yield takeEvery(mainPageTypes.RECENT_HOTELS, getRecentHotelsApi);
  yield takeEvery(mainPageTypes.FAVOUR_HOTEL, toogleHotelFavourApi);
  yield takeEvery(mainPageTypes.FAVOUR_BEST_HOTEL, bestHotelFavourApi);
  yield takeEvery(mainPageTypes.TOP_HOTEL, topHotelApi);
  yield takeEvery(mainPageTypes.RECOMMED_HOTEL, recommedHotelApi);
  yield takeEvery(mainPageTypes.BEST_RATED_HOTEL, bestRatedHotelApi);
  yield takeEvery(mainPageTypes.ONGOING_EVENTS, eventsOnGoing);
  yield takeEvery(mainPageTypes.EVENT_DETAIL, eventDetails);
}

function* getBestHotelsApi(action) {
  try {
    const response = yield call(getBestHotels, action?.params);
    yield put(mainPageCreators.bestHotelsSuccess(response?.data));
  } catch (error) {
    yield put(mainPageCreators.bestHotelsFailure(error));
  }
}

function* getRecentHotelsApi(action) {
  try {
    const response = yield call(getRecentViewedHotels, action?.params);
    yield put(mainPageCreators.recentHotelsSuccess(response?.data));
  } catch (error) {
    yield put(mainPageCreators.recentHotelsFailure(error));
  }
}

function* toogleHotelFavourApi(action) {
  try {
    const response = yield call(toggleHotelFavour, action.params);
    yield put(mainPageCreators.favourHotelSuccess(response?.data?.data));
  } catch (error) {
    yield put(mainPageCreators.favourHotelFailure(error));
  }
}

function* bestHotelFavourApi(action) {
  try {
    const response = yield call(toggleHotelFavour, action.params);
    yield put(mainPageCreators.favourBestHotelSuccess(response?.data?.data));
  } catch (error) {
    yield put(mainPageCreators.favourBestHotelFailure(error));
  }
}

function* topHotelApi(action) {
  try {
    const response = yield call(getTopHotels, action.params);
    yield put(mainPageCreators.topHotelSuccess(response));
  } catch (error) {
    yield put(mainPageCreators.topHotelFailure(error));
  }
}

function* recommedHotelApi(action) {
  try {
    const response = yield call(getRecommedHotels, action.params);
    yield put(mainPageCreators.recommedHotelSuccess(response));
  } catch (error) {
    yield put(mainPageCreators.recommedHotelFailure(error));
  }
}

function* bestRatedHotelApi(action) {
  try {
    const response = yield call(getBestRatedHotels, action.params);
    yield put(mainPageCreators.bestRatedHotelSuccess(response));
  } catch (error) {
    yield put(mainPageCreators.bestRatedHotelFailure(error));
  }
}

function* eventsOnGoing(action) {
  try {
    const response = yield call(getOnGoingEvents, action.params);

    yield put(mainPageCreators.ongoingEventsSuccess(response));
  } catch (error) {
    yield put(mainPageCreators.ongoingEventsFailure(error));
  }
}

function* eventDetails(action) {
  try {
    const response = yield call(getEventDetails, action.params);

    yield put(mainPageCreators.eventDetailSuccess(response));
  } catch (error) {
    yield put(mainPageCreators.eventDetailFailure(error));
  }
}
