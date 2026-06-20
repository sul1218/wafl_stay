import {createReducer} from 'reduxsauce';
import initialStates from '../../../redux/store/initialStates';
import {overseasTravelTypes} from './overseasTravel.action';
import {resetTypes} from '../../../redux/action/reset.action';

export const INITIAL_STATE = initialStates.overseasTravels;

const nationListSuccess = (state, {info}) => {
  return {
    ...state,
    nations: info,
    inserData: null
  };
};

const travelPackageSuccess = (state, {info}) => {
  return {
    ...state,
    travelPackages: info,
  };
};

const packageDetailSuccess = (state, {info}) => {
  return {
    ...state,
    packageDetail: info,
  };
};

const packagePaymentSuccess = (state, {info}) => {
  return {
    ...state,
    inserData: info.data,
  };
};

const accountListSuccess = (state, {info}) => {
  return {
    ...state,
    accountList: info.data,
  };
};

const resetStates = () => INITIAL_STATE;
export const HANDLERS = {
  [overseasTravelTypes.NATION_LIST_SUCCESS]: nationListSuccess,
  [overseasTravelTypes.TRAVEL_PACKAGE_SUCCESS]: travelPackageSuccess,
  [overseasTravelTypes.PACKAGE_DETAIL_SUCCESS]: packageDetailSuccess,
  [overseasTravelTypes.PACKAGE_PAYMENT_SUCCESS]: packagePaymentSuccess,
  [overseasTravelTypes.ACCOUNT_LIST_SUCCESS]: accountListSuccess,

  [resetTypes.RESET_STATES]: resetStates,
};

export default createReducer(INITIAL_STATE, HANDLERS);
