import {call, put, select, takeEvery} from 'redux-saga/effects';
import {snsloginCreators, snsloginTypes} from './snslogin.action';
import {getSNSLogin} from './snslogin.api';
import NavigationService from '../../../../navigations/NavigationService';

export function* watchSNSLogin() {
  yield takeEvery(snsloginTypes.LOGIN_ACTION, getSNSUserApi);
}

function* getSNSUserApi(action) {
  try {
    // const response = yield call(getSNSLogin, action.params.values);
    // if (response?.data?.messageCode === 200) {
    //   NavigationService.navigate('Main');
    // } else {
    //   yield put(snsloginCreators.authenticationFailed());
    // }
    const response = yield call(getSNSLogin, action?.params);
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
      action?.params?.title
        ? NavigationService.navigateParams(action?.params?.nav, {
            title: action?.params?.title,
          })
        : NavigationService.navigate(
            action?.params?.nav ? action?.params?.nav : 'Main',
          );
    } else {
      yield put(snsloginCreators.authenticationFailed());
    }
    yield put(loginCreators.loginActionSuccess(response?.data));
    yield put(snsloginCreators.snsloginActionSuccess(response?.data));
  } catch (error) {
    yield put(snsloginCreators.snsloginActionFailure(error));
  }
}
