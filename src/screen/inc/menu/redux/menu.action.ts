import {createActions} from 'reduxsauce';

const {Types, Creators} = createActions({
  menu: ['params'],
});

export const menuTypes = Types;
export const menuCreators = Creators;
