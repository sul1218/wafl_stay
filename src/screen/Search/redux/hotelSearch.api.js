import {BASE_URL} from '../../../config';
import {API} from '../../../helpers/api.helper';

export const getFilteredHotels = data => {
  return API.request({
    method: 'post',
    url: `${BASE_URL}/hotel/search?per_page=${data?.var?.per_page}&curr_page=${data?.var?.cur_page}&sort_by=${data?.var?.sort_by}&device_id=${data?.device_id}`,
    data: data?.api_body,
    lang: data?.lang,
  }).then(response => {
    return response;
  });
};

export const getAutoSearch = data => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/hotel/search/autocomplete/${data?.word}`,
    lang: data?.lang,
  }).then(response => {
    return response;
  });
};

export const getHistorySearch = data => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/hotel/search/last/${data?.device_id}`,
    lang: data?.lang,
  }).then(response => {
    return response;
  });
};

export const getCountries = data => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/comm/country/list?per_page=${data?.per_page}&curr_page=${data?.curr_page}&code_type=${data?.code_type}`,
    lang: data.lang,
  }).then(response => response);
};

export const getCities = data => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/comm/city/list/${data?.code}?per_page=${data?.per_page}&curr_page=${data?.curr_page}&code_type=${data?.code_type}`,
    lang: data?.lang,
  }).then(response => response);
};

export const getFiltersApi = lang => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/hotel/filter`,
    lang: lang,
  }).then(response => response);
};

// export const quickFiltersApi = lang => {
//   return API.request({
//     method: 'get',
//     url: `${BASE_URL}/hotel/quick-filter`,
//     lang: lang,
//   }).then(response => response);
// };

export const quickFiltersApi = lang => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/location/select`,
    lang: lang,
  }).then(response => response);
};
