import {createReducer} from 'reduxsauce';
import initialStates from '../../../../redux/store/initialStates';
import {joinTypes} from './join.action';
import {resetTypes} from '../../../../redux/action/reset.action';

export const INITIAL_STATE = initialStates.join;

const duplicateSuccess = (state, {info}) => ({
  ...state,
  duplicateId: info?.messageCode,
});

const userSignUpSuccess = (state, {info}) => ({
  ...state,
  signUp: info,
});

const sendCodeSuccess = (state, {info}) => ({
  ...state,
  authCode: info,
});

const clearState = state => ({
  ...state,
  duplicateId: '',
});

const resetStates = () => INITIAL_STATE;

export const HANDLERS = {
  [joinTypes.DUPLICATE_SUCCESS]: duplicateSuccess,
  [joinTypes.USER_SIGN_UP_SUCCESS]: userSignUpSuccess,
  [joinTypes.SEND_CODE_SUCCESS]: sendCodeSuccess,
  [joinTypes.CLEAR_DUPLICATE]: clearState,
  [resetTypes.RESET_STATES]: resetStates,
};

export default createReducer(INITIAL_STATE, HANDLERS);
