import {call, put, takeEvery} from 'redux-saga/effects';
import {
  recommandedTravelCreators,
  recommandedTravelTypes,
} from './recommandedTravel.action';
import {
  tagsList,
  travelList,
  nearbyHotelsList,
  hotelDetail,
} from './recommandedTravel.api';

export function* watchRecommandedTravel() {
  yield takeEvery(recommandedTravelTypes.TAGS_LIST, getTagsList);
  yield takeEvery(recommandedTravelTypes.TRAVEL_LIST, getTravelList);
  yield takeEvery(recommandedTravelTypes.NEARBY_HOTELS, getNearbyHotels);
  yield takeEvery(recommandedTravelTypes.DETAIL_HOTEL, getHotelDetail);
}

function* getTagsList(action) {
  try {
    const response = yield call(tagsList, action.params);
    yield put(recommandedTravelCreators.tagsListSuccess(response));
  } catch (error) {
    yield put(recommandedTravelCreators.tagsListFailure(error));
  }
}

function* getTravelList(action) {
  try {
    const response = yield call(travelList, action.params);
    yield put(recommandedTravelCreators.travelListSuccess(response));
  } catch (error) {
    yield put(recommandedTravelCreators.travelListSuccess(error));
  }
}

function* getNearbyHotels(action) {
  try {
    const response = yield call(nearbyHotelsList, action.params);

    console.log(response);
    yield put(recommandedTravelCreators.nearbyHotelsSuccess(response));
  } catch (error) {
    yield put(recommandedTravelCreators.nearbyHotelsFailure(error));
  }
}

function* getHotelDetail(action) {
  try {
    const response = yield call(hotelDetail, action.params);
    yield put(recommandedTravelCreators.detailHotelSuccess(response));
  } catch (error) {
    yield put(recommandedTravelCreators.detailHotelFailure(error));
  }
}
