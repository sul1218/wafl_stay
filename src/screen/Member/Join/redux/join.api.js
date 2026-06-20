import {BASE_URL} from '../../../../config';
import {API} from '../../../../helpers/api.helper';

export const checkDuplicateUser = data => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/user/check/id/${data}`,
  }).then(response => response);
};

export const getSignUp = data => {
  return API.request({
    method: 'post',
    url: `${BASE_URL}/user/join`,
    data,
  }).then(response => response);
};

export const sendCodeToMobile = data => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/sms/Reqcode/${data}`,
  }).then(response => response);
};
