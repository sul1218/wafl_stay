import {API} from '../../../helpers/api.helper';
import {BASE_URL} from '../../../config';

export const getBookingList = async data => {
  const response = await API.request({
    method: 'get',
    url: `${BASE_URL}/booking/my-list?list_type=${data.list_type}&start_date=${data.start_date}&end_date=${data.end_date}`,
  });
  return response.data;
};

export const feedListApi = data => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/feed/my/list?per_page=${data?.per_page}&curr_pgae=${data?.curr_pgae}&sort_by=${data?.sort_by}`,
    lang: 'en',
  }).then(response => {
    return response.data;
  });
};

export const wishListHotelsApi = data => {
  return API.request({
    method: 'post',
    url: `${BASE_URL}/hotel/my/favor?per_page=${data?.var?.per_page}&curr_page=${data?.var?.curr_page}`,
    data: data?.api_body,
    lang: data?.lang,
  }).then(response => {
    return response;
  });
};

export const getFeedFollowListApi = lang => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/user/follow`,
    lang: lang,
  }).then(response => {
    return response.data;
  });
};

export const getFeedFollowerListApi = lang => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/user/follower`,
    lang: lang,
  }).then(response => {
    return response.data;
  });
};

export const getScoresApi = data => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/activity/count/${data?.idx}`,
    lang: data?.lang,
  }).then(response => {
    return response.data;
  });
};

export const getPaymentListApi = data => {
  console.log(data);
  return API.request({
    method: 'get',
    url: `${BASE_URL}/payment/select/${
      !data?.user_seq ? 'all' : data?.user_seq
    }?pay_state=${!data?.pay_state ? 'all' : data?.pay_state}&sdate=${
      !data?.sdate ? '' : data?.sdate
    }&edate=${!data?.edate ? 'all' : data?.edate}&order_by=idx`,
    lang: data?.lang,
  }).then(response => {
    return response.data;
  });
};

export const getPaymentDetailApi = data => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/payment/detail/${data?.idx}`,
    lang: data?.lang,
  }).then(response => {
    return response.data;
  });
};

export const PaymentCancellationApi = data => {
  return API.request({
    method: 'post',
    url: `${BASE_URL}/booking/cancel-nicepay2`,
    data: data?.api_body,
    lang: data?.lang,
  }).then(response => {
    return response;
  });
};

export const eventsList = data => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/event/list/${data?.user_seq}/${data?.guban}`,
    lang: data?.lang,
  }).then(response => {
    return response.data;
  });
};

export const deleteFeedApi = data => {
  return API.request({
    method: 'post',
    url: `${BASE_URL}/feed/delete`,
    lang: data?.lang,
    data: data?.api_body,
  }).then(response => {
    return response.data;
  });
};

export const reviewsListApi = data => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/review/${data?.user_seq}`,
  }).then(response => {
    return response.data;
  });
};

export const deleteReviewApi = data => {
  return API.request({
    method: 'delete',
    url: `${BASE_URL}/review/delete`,
    data: data?.api_body,
  }).then(response => {
    return response.data;
  });
};

export const getReviewInfoApi = data => {
  console.log('xx- data', data);
  return API.request({
    method: 'get',
    url: `${BASE_URL}/review/info/${data}`,
  }).then(response => {
    return response.data;
  });
};

export const putReviewUpdateApi = data => {
  return API.request({
    method: 'put',
    url: `${BASE_URL}/review/update`,
    data: data,
  }).then(response => {
    return response.data;
  });
};
