import {createActions} from 'reduxsauce';

const {Types, Creators} = createActions({
  duplicate: ['params'],
  duplicateSuccess: ['info'],
  duplicateFailure: ['error'],

  userSignUp: ['params'],
  userSignUpSuccess: ['info'],
  userSignUpFailure: ['error'],

  sendCode: ['params'],
  sendCodeSuccess: ['info'],
  sendCodeFailure: ['error'],

  clearDuplicate: [],
});

export const joinTypes = Types;
export const joinCreators = Creators;
