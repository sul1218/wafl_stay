import {call, put, takeEvery} from 'redux-saga/effects';
import {loginCreators, loginTypes} from './login.action';
import {getLogin, userInfoApi, userRefreshTokenApi, sendCodeToMobile2} from './login.api';
import NavigationService from '../../../../navigations/NavigationService';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {resetCreators} from '../../../../redux/action/reset.action';

export function* watchLogin() {
  yield takeEvery(loginTypes.LOGIN_ACTION, getUserApi);
  yield takeEvery(loginTypes.USER_INFO, getUserInfoApi);
  yield takeEvery(loginTypes.USER_REFRESH_TOKEN, getUserRefreshTokenApi);
  yield takeEvery(loginTypes.SEND_CODE2, sendAuthCode2);
}

function* getUserApi(action) {
  try {
    const response = yield call(getLogin, action?.params);
    if (response?.data?.messageCode === 200) {
      const storeData = async value => {
        try {
          await AsyncStorage.setItem(
            '@auth',
            response?.data?.data?.accessToken,
          );
        } catch (e) {
          // saving error
        }
      };
      storeData();
      const responseUser = yield call(userInfoApi);
      yield put(loginCreators.userInfoSuccess(responseUser?.data));

      action?.params?.title
        ? NavigationService.navigateParams(action?.params?.nav, {
            title: action?.params?.title,
          })
        : NavigationService.navigate(
            action?.params?.nav ? action?.params?.nav : 'Main',
          );
    } else {
      yield put(loginCreators.authenticationFailed());
    }
    yield put(loginCreators.loginActionSuccess(response?.data));
  } catch (error) {
    yield put(loginCreators.loginActionFailure(error));
  }
}

function* getUserInfoApi() {
  try {
    const response = yield call(userInfoApi);
    yield put(loginCreators.userInfoSuccess(response?.data));
  } catch (error) {
    yield put(loginCreators.userInfoFailure(error));
  }
}

function* getUserRefreshTokenApi(action) {
  try {
    const response = yield call(userRefreshTokenApi, action?.params);
    response?.data?.messageCode !== 401
      ? null
      : (yield put(resetCreators.resetStates()),
        NavigationService.navigate('Login'));
    yield put(loginCreators.userRefreshTokenSuccess(response?.data));
  } catch (error) {
    yield put(loginCreators.userRefreshTokenFailure(error));
  }
}

function* sendAuthCode2(action) {
  try {
    const response = yield call(sendCodeToMobile2, action?.params);
    yield put(loginCreators.sendCodeSuccess2(response?.data));
  } catch (error) {
    yield put(loginCreators.sendCodeFailure2(error));
  }
}
