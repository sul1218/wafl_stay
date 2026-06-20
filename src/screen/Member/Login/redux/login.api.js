import {BASE_URL} from '../../../../config';
import {API} from '../../../../helpers/api.helper';

export const getLogin = data => {
  const {nav, title, ...dataa} = data;
  return API.request({
    method: 'post',
    url: `${BASE_URL}/user/auth/login`,
    data: dataa,
  }).then(response => response);
};

export const userInfoApi = () => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/user/info`,
  }).then(response => response);
};
export const userRefreshTokenApi = data => {
  return API.request({
    method: 'put',
    url: `${BASE_URL}/user/token/refresh`,
    data: data,
  }).then(response => response);
};

export const sendCodeToMobile2 = data => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/sms/Reqcode/${data}`,
  }).then(response => response);
};

