import {BASE_URL} from '../../../../config';
import {API} from '../../../../helpers/api.helper';

export const hotelDetailApi = data => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/hotel/search-v2/${data?.hotel_id}?device_id=${data?.device_id}`,
    lang: data?.lang,
  }).then(response => response);
};

export const hotelFeedsApi = data => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/hotel/feeds/${data?.id}`,
    lang: data?.lang,
  }).then(response => response);
};

export const hotelFeedLikeApi = ({data}) => {
  return API.request({
    method: 'post',
    url: `${BASE_URL}/feed/favor/${data}`,
  }).then(response => {
    return response.data;
  });
};

export const hotelRoomsApi = data => {
  return API.request({
    method: 'post',
    url: `${BASE_URL}/hotel/rooms-v2/${data?.hotel_Id}`,
    data: data?.api_body,
    lang: data?.lang,
  }).then(response => {
    return response;
  });
};
export const payMethodApi = data => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/comm/pay/method?per_page=${data.per_page}&curr_pgae=${data.curr_page}&code_type=${data.code_type}`,
    lang: data?.lang,
  }).then(response => response);
};

export const hotelReviewsApi = data => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/hotel/reviews/${data?.id}?per_page=${data?.per_page}&curr_page=${data?.cur_page}`,
    lang: data?.lang,
  }).then(response => {
    return response;
  });
};

//2023-06-07 alex
export const bookHotelApi = data => {
  return API.request({
    method: 'post',
    url: `${BASE_URL}/booking/prepare-v2`,
    data: JSON.stringify(data?.api_body),
    lang: data?.lang,
  }).then(response => {
    return response;
  });
};

export const holdBookingApi = data => {
  return API.request({
    method: 'post',
    url: `${BASE_URL}/booking/hold-v2`,
    lang: data?.lang,
    data: data?.api_body,
  }).then(response => {
    return response;
  });
};

export const resumeBookingApi = data => {
  return API.request({
    method: 'post',
    url: `${BASE_URL}/booking/resume`,
    lang: data?.lang,
    data: data.api_body,
  }).then(response => {
    return response;
  });
};

export const hotelRatingApi = data => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/hotel/ratings/${data?.id}`,
    lang: data?.lang,
  }).then(response => {
    return response;
  });
};

export const checkPaymentStatusApi = order_no => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/booking/payment-check/${order_no}`,
  }).then(response => {
    return response;
  });
};

export const bookingViewApi = data => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/booking/view/${data?.resv_seq}`,
    lang: data?.lang,
  }).then(response => {
    return response;
  });
};

export const approveKakaopayApi = () => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/booking/kakao-pay-approve`,
  }).then(response => {
    return response;
  });
};

export const bookingSearchApi = data => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/booking/search?email=${data?.email}&resv_no=${data?.resv_no}`,
    lang: data?.lang,
  }).then(response => {
    return response;
  });
};

export const cancleBookingApi = data => {
  return API.request({
    method: 'delete',
    url: `${BASE_URL}/booking/cancel/${data?.resv_seq}`,
    lang: data?.lang,
  }).then(response => {
    return response;
  });
};

export const toggleHotelFavourite = data => {
  return API.request({
    method: 'post',
    url: `${BASE_URL}/hotel/favor/${data?.hotel_id}`,
    lang: data?.lang,
  }).then(response => response);
};

export const postReviewApi = data => {
  return API.request({
    method: 'post',
    url: `${BASE_URL}/review/insert`,
    lang: data?.lang,
    data: data?.api_body,
  }).then(response => response);
};
