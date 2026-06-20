import {createActions} from 'reduxsauce';

const {Types, Creators} = createActions({
  noticeList: ['params'],
  noticeListSuccess: ['info'],
  noticeListFailure: ['error'],

  noticeDetail: ['params'],
  noticeDetailSuccess: ['info'],
  noticeDetailFailure: ['error'],

  magazineList: ['params'],
  magazineListSuccess: ['info'],
  magazineListFailure: ['error'],

  magazineDetail: ['params'],
  magazineDetailSuccess: ['info'],
  magazineDetailFailure: ['error'],

  specialList: ['params'],
  specialListSuccess: ['info'],
  specialListFailure: ['error'],

  specialDetail: ['params'],
  specialDetailSuccess: ['info'],
  specialDetailFailure: ['error'],

  joinEvent: ['params'],
  joinEventSuccess: ['info'],
  joinEventFailure: ['error'],
});

export const communityTypes = Types;
export const communityCreators = Creators;
