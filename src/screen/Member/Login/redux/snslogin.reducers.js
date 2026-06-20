import {createReducer} from 'reduxsauce';
import initialStates from '../../../../redux/store/initialStates';
import {snsloginTypes} from './snslogin.action';
import {resetTypes} from '../../../../redux/action/reset.action';

export const INITIAL_STATE = initialStates.user;

const snsloginActionSuccess = (state, {info}) => ({
  ...state,
  loginUser: info.data,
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

const resetStates = () => INITIAL_STATE;

export const HANDLERS = {
  [snsloginTypes.LOGIN_ACTION_SUCCESS]: snsloginActionSuccess,
  [snsloginTypes.AUTHENTICATION_FAILED]: authenticationFailed,
  [snsloginTypes.AUTHENTICATION_FAILED_STATE]: authenticationFailedState,
  [resetTypes.RESET_STATES]: resetStates,
};

export default createReducer(INITIAL_STATE, HANDLERS);
