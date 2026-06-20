import {createReducer} from 'reduxsauce';
import initialStates from '../../../../redux/store/initialStates';
import {menuTypes} from './menu.action';

export const INITIAL_STATE = initialStates.menu;

export const HANDLERS = {};

export default createReducer(INITIAL_STATE, HANDLERS);
