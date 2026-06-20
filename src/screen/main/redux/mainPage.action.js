import {createActions} from 'reduxsauce';

const {Types, Creators} = createActions({
  bestHotels: ['params'],
  bestHotelsSuccess: ['info'],
  bestHotelsFailure: ['error'],

  recentHotels: ['params'],
  recentHotelsSuccess: ['info'],
  recentHotelsFailure: ['error'],

  favourHotel: ['params'],
  favourHotelSuccess: ['info'],
  favourHotelFailure: ['error'],

  favourBestHotel: ['params'],
  favourBestHotelSuccess: ['info'],
  favourBestHotelFailure: ['error'],

  topHotel: ['params'],
  topHotelSuccess: ['info'],
  topHotelFailure: ['error'],

  recommedHotel: ['params'],
  recommedHotelSuccess: ['info'],
  recommedHotelFailure: ['error'],

  bestRatedHotel: ['params'],
  bestRatedHotelSuccess: ['info'],
  bestRatedHotelFailure: ['error'],

  ongoingEvents: ['params'],
  ongoingEventsSuccess: ['info'],
  ongoingEventsFailure: ['error'],

  eventDetail: ['params'],
  eventDetailSuccess: ['info'],
  eventDetailFailure: ['error'],
});

export const mainPageTypes = Types;
export const mainPageCreators = Creators;
