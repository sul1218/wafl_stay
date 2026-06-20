import {call, put, takeEvery} from 'redux-saga/effects';
import {
  overseasTravelCreators,
  overseasTravelTypes,
} from './overseasTravel.action';
import {
  nationList,
  travelPackages,
  packageDetail,
  packagePayment,
  accountListApi
} from './overseasTravel.api';
import NavigationService from '../../../navigations/NavigationService';

export function* watchOverseasTravel() {
  yield takeEvery(overseasTravelTypes.NATION_LIST, getNationList);
  yield takeEvery(overseasTravelTypes.TRAVEL_PACKAGE, getTravelPackages);
  yield takeEvery(overseasTravelTypes.PACKAGE_DETAIL, getPackageDetail);
  yield takeEvery(overseasTravelTypes.PACKAGE_PAYMENT, getPackagePayment);
  yield takeEvery(overseasTravelTypes.ACCOUNT_LIST, getAccountList);
  
}

function* getNationList(action) {
  try {
    const response = yield call(nationList, action.params);
    yield put(overseasTravelCreators.nationListSuccess(response));
  } catch (error) {
    yield put(overseasTravelCreators.nationListFailure(error));
  }
}

function* getTravelPackages(action) {
  try {
    const response = yield call(travelPackages, action.params);
    yield put(overseasTravelCreators.travelPackageSuccess(response));
  } catch (error) {
    yield put(overseasTravelCreators.travelPackageFailure(error));
  }
}

function* getPackageDetail(action) {
  try {
    const response = yield call(packageDetail, action.params);
    yield put(overseasTravelCreators.packageDetailSuccess(response));
  } catch (error) {
    yield put(overseasTravelCreators.packageDetailFailure(error));
  }
}

function* getPackagePayment(action) {
  try {
    const response = yield call(packagePayment, action.params);
    // response.messageCode === 200
    //   ? NavigationService.navigateParams('PayOk', {
    //       info: action.params?.info,
    //     })
    //   : null;
    yield put(overseasTravelCreators.packagePaymentSuccess(response));
  } catch (error) {
    yield put(overseasTravelCreators.packagePaymentFailure(error));
  }
}

function* getAccountList(action) {
  try {
    const response = yield call(accountListApi, action.params);
    yield put(overseasTravelCreators.accountListSuccess(response));
  } catch (error) {
    yield put(overseasTravelCreators.accountListFailure(error));
  }
}
