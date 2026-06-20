import {API} from '../../../helpers/api.helper';
import {BASE_URL} from '../../../config';

export const nationList = async data => {
  const response = await API.request({
    method: 'get',
    url: `${BASE_URL}/nation/select`,
    lang: data?.lang,
  });
  return response.data;
};

export const travelPackages = async data => {
  const response = await API.request({
    method: 'get',
    url: `${BASE_URL}/product/select?state=${data?.state}&nation=${data?.nation}&limit=5&offset=0&order_by=edate desc`,
    lang: data?.lang,
  });
  return response.data;
};

export const packageDetail = async data => { 
  const response = await API.request({
    method: 'get',
    url: `${BASE_URL}/product/detail/${data?.idx}/product`,
    lang: data?.lang,
  });
  return response.data;
};

// export const packagePayment = async data => {
//   const response = await API.request({
//     method: 'get',
//     url: `${BASE_URL}/product/pay/${data?.idx}/product`,
//     lang: data?.lang,
//   });
//   return response.data;
// };

// export const packagePayment = async data => {
//   console.log('tlfgod!!!');
//   const response = await API.request({
//     method: 'post',
//     url: `${BASE_URL}/productPay/insert`,
//     lang: data?.lang,
//     data: data?.info,
//     b
//   });
//   return response.data;
// };

export const packagePayment = data => {
  return API.request({
    method: 'post',
    url: `${BASE_URL}/productPay/insert`,
    data: JSON.stringify(data?.info),
    lang: data?.lang,
  }).then(response => {
    return response;
  });
};


export const checkPaymentStatusApi = idx => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/booking/payment-check2/${idx}`,
  }).then(response => {
    return response;
  });
};

export const accountListApi = idx => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/account/select`,
  }).then(response => {
    return response;
  });
};