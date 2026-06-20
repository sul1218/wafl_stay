import {createReducer} from 'reduxsauce';
import initialStates from '../../../redux/store/initialStates';
import {recommandedTravelTypes} from './recommandedTravel.action';
import {resetTypes} from '../../../redux/action/reset.action';

export const INITIAL_STATE = initialStates.recommandedTravels;

const tagsListSuccess = (state, {info}) => {
  return {
    ...state,
    recommandedTags: info,
  };
};

const travelListSuccess = (state, {info}) => {
  return {
    ...state,
    recommandedTravels: info,
  };
};

const nearbyHotelsSuccess = (state, {info}) => {
  return {
    ...state,
    nearbyHotels: info,
  };
};

const detailHotelSuccess = (state, {info}) => {
  return {
    ...state,
    recommandedHotel: info,
  };
};

const resetStates = () => INITIAL_STATE;
export const HANDLERS = {
  [recommandedTravelTypes.TAGS_LIST_SUCCESS]: tagsListSuccess,
  [recommandedTravelTypes.TRAVEL_LIST_SUCCESS]: travelListSuccess,
  [recommandedTravelTypes.NEARBY_HOTELS_SUCCESS]: nearbyHotelsSuccess,
  [recommandedTravelTypes.DETAIL_HOTEL_SUCCESS]: detailHotelSuccess,

  [resetTypes.RESET_STATES]: resetStates,
};

export default createReducer(INITIAL_STATE, HANDLERS);
