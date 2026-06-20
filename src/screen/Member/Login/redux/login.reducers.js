import {createReducer} from 'reduxsauce';
import initialStates from '../../../../redux/store/initialStates';
import {loginTypes} from './login.action';
import {resetTypes} from '../../../../redux/action/reset.action';

export const INITIAL_STATE = initialStates.user;

const loginActionSuccess = (state, {info}) => ({
  ...state,
  loginUser: info?.data,
  authFailed: false,
});

const authenticationFailed = state => ({
  ...state,
  authFailed: true,
});

const authenticationFailedState = state => ({
  ...state,
  authFailed: false,
});

const userInfoSuccess = (state, {info}) => ({
  ...state,
  userDetails: info?.data?.dataList[0],
});
const userRefreshTokenSuccess = (state, {info}) => {
  return {...state, refreshToken: info};
};

const sendCodeSuccess2 = (state, {info}) => ({
  ...state,
  authCode: info,
});

const resetStates = () => INITIAL_STATE;
export const HANDLERS = {
  [loginTypes.LOGIN_ACTION_SUCCESS]: loginActionSuccess,
  [loginTypes.USER_INFO_SUCCESS]: userInfoSuccess,
  [loginTypes.USER_REFRESH_TOKEN_SUCCESS]: userRefreshTokenSuccess,
  [loginTypes.AUTHENTICATION_FAILED]: authenticationFailed,
  [loginTypes.AUTHENTICATION_FAILED_STATE]: authenticationFailedState,
  [loginTypes.SEND_CODE_SUCCESS2]: sendCodeSuccess2,
  [resetTypes.RESET_STATES]: resetStates,
};

export default createReducer(INITIAL_STATE, HANDLERS);
