import {createActions} from 'reduxsauce';

const {Types, Creators} = createActions({
  tagsList: ['params'],
  tagsListSuccess: ['info'],
  tagsListFailure: ['error'],

  travelList: ['params'],
  travelListSuccess: ['info'],
  travelListFailure: ['error'],

  nearbyHotels: ['params'],
  nearbyHotelsSuccess: ['info'],
  nearbyHotelsFailure: ['error'],

  detailHotel: ['params'],
  detailHotelSuccess: ['info'],
  detailHotelFailure: ['error'],
});

export const recommandedTravelTypes = Types;
export const recommandedTravelCreators = Creators;
