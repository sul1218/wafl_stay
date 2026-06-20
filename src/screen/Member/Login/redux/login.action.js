import {createActions} from 'reduxsauce';

const {Types, Creators} = createActions({
  loginAction: ['params'],
  loginActionSuccess: ['info'],
  loginActionFailure: ['error'],

  userInfo: ['params'],
  userInfoSuccess: ['info'],
  userInfoFailure: ['error'],

  userRefreshToken: ['params'],
  userRefreshTokenSuccess: ['info'],
  userRefreshTokenFailure: ['error'],

  authenticationFailed: [],
  authenticationFailedState: [],

  sendCode2: ['params'],
  sendCodeSuccess2: ['info'],
  sendCodeFailure2: ['error'],
});

export const loginTypes = Types;
export const loginCreators = Creators;
