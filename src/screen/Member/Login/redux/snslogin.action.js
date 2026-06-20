import {createActions} from 'reduxsauce';

const {Types, Creators} = createActions({
  snsloginAction: ['params'],
  snsloginActionSuccess: ['info'],
  snsloginActionFailure: ['error'],

  authenticationFailed: [],
  authenticationFailedState: [],
});

export const snsloginTypes = Types;
export const snsloginCreators = Creators;
