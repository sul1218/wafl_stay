import {BASE_URL} from '../../../config';
import {API} from '../../../helpers/api.helper';

export const getBestHotels = data => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/hotel/best?per_page=${data?.per_page}&curr_page=${data?.curr_page}&sort_by=${data?.sort_by}`,
    lang: data?.lang,
  }).then(response => response);
};

export const getRecentViewedHotels = data => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/hotel/last-view?device_id=${data?.device_id}`,
    lang: data?.lang,
  }).then(response => {
    return response;
  });
};

export const toggleHotelFavour = data => {
  return API.request({
    method: 'post',
    url: `${BASE_URL}/hotel/favor/${data?.hotel_id}`,
    // lang: data?.lang,
  }).then(response => response);
};

export const getTopHotels = data => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/hotel/top`,
    lang: data?.lang,
  }).then(response => {
    return response.data;
  });
};

export const getRecommedHotels = data => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/hotel/recommed?gr_code=${data.gr_code}`,
    lang: data?.lang,
  }).then(response => {
    return response.data;
  });
};

export const getBestRatedHotels = data => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/hotel/best?gr_code=${data.gr_code}`,
    lang: data?.lang,
  }).then(response => {
    return response.data;
  });
};

export const getOnGoingEvents = data => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/board/event?type=${data?.type}`,
    lang: data?.lang,
  }).then(response => {
    return response.data;
  });
};

export const getEventDetails = data => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/board/event/${data?.id}`,
    lang: data?.lang,
  }).then(response => {
    return response.data;
  });
};
