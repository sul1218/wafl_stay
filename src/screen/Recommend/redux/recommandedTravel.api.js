import { API } from '../../../helpers/api.helper';
import { BASE_URL } from '../../../config';

export const tagsList = async data => {
  const response = await API.request({
    method: 'get',
    url: `${BASE_URL}/tag/select`,
    lang: data?.lang,
  });
  return response.data;
};

export const travelList = async data => {
  const response = await API.request({
    method: 'get',
    url: `${BASE_URL}/travel/select/recommended_tour/${data?.tag}`,
    lang: data?.lang,
  });
  return response.data;
};

// export const nearbyHotelsList = async data => {
//   const response = await API.request({
//     method: 'get',
//     url: `${BASE_URL}/recommend/${data?.idx}`,
//     lang: data?.lang,
//   });
//   return response.data;
// };

export const nearbyHotelsList = async data => {
  // const response = await API.request({
  //   method: 'post',
  //   url: `${BASE_URL}/hotel/RecommendedHotels?idx=${data?.idx}`,
  //   lang: data?.lang,
  // });
  // return response.data;
  return API.request({
    method: 'post',
    url: `${BASE_URL}/hotel/RecommendedHotels?idx=${data?.idx}`,
    data: data?.body,
    lang: data?.lang,
  }).then(response => {
    return response.data;
  });
};

export const hotelDetail = async data => {
  const response = await API.request({
    method: 'get',
    url: `${BASE_URL}/travel/recommended_tour/detail/${data?.id}`,
    lang: data?.lang,
  });
  return response.data;
};
