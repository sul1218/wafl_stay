import {call, put, select, takeEvery} from 'redux-saga/effects';
import {joinCreators, joinTypes} from './join.action';
import {checkDuplicateUser, getSignUp, sendCodeToMobile} from './join.api';
import NavigationService from '../../../../navigations/NavigationService';

export function* watchJoin() {
  yield takeEvery(joinTypes.DUPLICATE, checkUserId);
  yield takeEvery(joinTypes.USER_SIGN_UP, newUserSignUp);
  yield takeEvery(joinTypes.SEND_CODE, sendAuthCode);
}

function* checkUserId(action) {
  try {
    const response = yield call(checkDuplicateUser, action?.params);
    yield put(joinCreators.duplicateSuccess(response?.data));
  } catch (error) {
    yield put(joinCreators.duplicateFailure(error));
  }
}

function* newUserSignUp(action) {
  try {
    console.log(action.params.updatedValues)
    const response = yield call(getSignUp, action?.params?.updatedValues);
    if (response?.data?.messageCode === 200) {
      NavigationService.navigate('JoinOk');
    }
    yield put(joinCreators.userSignUpSuccess(response?.data));
  } catch (error) {
    yield put(joinCreators.userSignUpFailure(error));
  }
}

function* sendAuthCode(action) {
  try {
    const response = yield call(sendCodeToMobile, action?.params);
    yield put(joinCreators.sendCodeSuccess(response?.data));
  } catch (error) {
    yield put(joinCreators.sendCodeFailure(error));
  }
}
