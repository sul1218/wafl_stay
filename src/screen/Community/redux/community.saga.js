import {call, put, takeEvery} from 'redux-saga/effects';
import {communityCreators, communityTypes} from './community.action';
import {
  noticeList,
  noticeDetail,
  magazineList,
  magazineDetail,
  specialList,
  specialDetail,
  checkEvent,
} from './community.api';

export function* watchCommunity() {
  yield takeEvery(communityTypes.NOTICE_LIST, getNoticeList);
  yield takeEvery(communityTypes.NOTICE_DETAIL, getDetailList);
  yield takeEvery(communityTypes.MAGAZINE_LIST, getMagazineList);
  yield takeEvery(communityTypes.MAGAZINE_DETAIL, getMagazineDetail);
  yield takeEvery(communityTypes.SPECIAL_LIST, getSpecialList);
  yield takeEvery(communityTypes.SPECIAL_DETAIL, getSpecialDetail);
  yield takeEvery(communityTypes.JOIN_EVENT, joinEvent);
}

function* getNoticeList(action) {
  try {
    const response = yield call(noticeList, action.params);
    yield put(communityCreators.noticeListSuccess(response));
  } catch (error) {
    yield put(communityCreators.noticeListFailure(error));
  }
}

function* getDetailList(action) {
  try {
    const response = yield call(noticeDetail, action.params);
    yield put(communityCreators.noticeDetailSuccess(response));
  } catch (error) {
    yield put(communityCreators.noticeDetailFailure(error));
  }
}

function* getMagazineList(action) {
  try {
    const response = yield call(magazineList, action.params);
    yield put(communityCreators.magazineListSuccess(response));
  } catch (error) {
    yield put(communityCreators.magazineListFailure(error));
  }
}

function* getMagazineDetail(action) {
  try {
    const response = yield call(magazineDetail, action.params);
    yield put(communityCreators.magazineDetailSuccess(response));
  } catch (error) {
    yield put(communityCreators.magazineDetailFailure(error));
  }
}

function* getSpecialList(action) {
  try {
    const response = yield call(specialList, action.params);
    yield put(communityCreators.specialListSuccess(response));
  } catch (error) {
    yield put(communityCreators.specialListFailure(error));
  }
}

function* getSpecialDetail(action) {
  try {
    const response = yield call(specialDetail, action.params);
    yield put(communityCreators.specialDetailSuccess(response));
  } catch (error) {
    yield put(communityCreators.specialDetailFailure(error));
  }
}

function* joinEvent(action) {
  try {
    const response = yield call(checkEvent, action.params);
    yield put(communityCreators.joinEventSuccess(response));
  } catch (error) {
    yield put(communityCreators.joinEventFailure(error));
  }
}
