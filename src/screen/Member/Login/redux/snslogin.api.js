import {BASE_URL} from '../../../../config';
import {API} from '../../../../helpers/api.helper';

export const getSNSLogin = data => {
  return API.request({
    method: 'post',
    url: `${BASE_URL}/user/auth/snslogin`,
    data,
  }).then(response => response);
};
