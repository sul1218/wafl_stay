import {createReducer} from 'reduxsauce';
import {communityTypes} from './community.action';
import initialStates from '../../../redux/store/initialStates';
import {resetTypes} from '../../../redux/action/reset.action';

export const INITIAL_STATE = initialStates.overseasTravels;

const noticeListSuccess = (state, {info}) => {
  return {
    ...state,
    noticeList: info,
  };
};

const noticeDetailSuccess = (state, {info}) => {
  return {
    ...state,
    noticeDetail: info,
  };
};

const magazineListSuccess = (state, {info}) => {
  return {
    ...state,
    magazineList: info?.data?.dataList,
  };
};

const magazineDetailSuccess = (state, {info}) => {
  return {
    ...state,
    magazineDetail: info?.data,
  };
};

const specialListSuccess = (state, {info}) => {
  return {
    ...state,
    specialList: info?.data?.dataList,
  };
};

const specialDetailSuccess = (state, {info}) => {
  return {
    ...state,
    specialDetail: info?.data,
  };
};

const joinEventSuccess = (state, {info}) => {
  return {
    ...state,
    insertId: info?.data,
  };
};

const resetStates = () => INITIAL_STATE;
export const HANDLERS = {
  [communityTypes.NOTICE_LIST_SUCCESS]: noticeListSuccess,
  [communityTypes.NOTICE_DETAIL_SUCCESS]: noticeDetailSuccess,
  [communityTypes.MAGAZINE_LIST_SUCCESS]: magazineListSuccess,
  [communityTypes.MAGAZINE_DETAIL_SUCCESS]: magazineDetailSuccess,
  [communityTypes.SPECIAL_LIST_SUCCESS]: specialListSuccess,
  [communityTypes.SPECIAL_DETAIL_SUCCESS]: specialDetailSuccess,
  [communityTypes.JOIN_EVENT_SUCCESS]: joinEventSuccess,

  [resetTypes.RESET_STATES]: resetStates,
};

export default createReducer(INITIAL_STATE, HANDLERS);
