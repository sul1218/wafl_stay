import {createActions} from 'reduxsauce';

const {Types, Creators} = createActions({
  nationList: ['params'],
  nationListSuccess: ['info'],
  nationListFailure: ['error'],

  travelPackage: ['params'],
  travelPackageSuccess: ['info'],
  travelPackageFailure: ['error'],

  packageDetail: ['params'],
  packageDetailSuccess: ['info'],
  packageDetailFailure: ['error'],

  packagePayment: ['params'],
  packagePaymentSuccess: ['info'],
  packagePaymentFailure: ['error'],

  accountList: ['params'],
  accountListSuccess: ['info'],
  accountListFailure: ['error'],
});

export const overseasTravelTypes = Types;
export const overseasTravelCreators = Creators;
