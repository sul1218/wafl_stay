import {API} from '../../../helpers/api.helper';
import {BASE_URL} from '../../../config';

export const noticeList = async data => {
  const response = await API.request({
    method: 'get',
    url: `${BASE_URL}/board/notice`,
    lang: data?.lang,
  });
  return response.data;
};

export const noticeDetail = async data => {
  const response = await API.request({
    method: 'get',
    url: `${BASE_URL}/board/notice/${data?.idx}`,
    lang: data?.lang,
  });
  return response.data;
};

export const magazineList = async data => {
  const response = await API.request({
    method: 'get',
    url: `${BASE_URL}/board/magazine`,
    lang: data?.lang,
  });
  return response.data;
};

export const magazineDetail = async data => {
  const response = await API.request({
    method: 'get',
    url: `${BASE_URL}/board/magazine/${data?.idx}`,
    lang: data?.lang,
  });
  return response.data;
};

export const specialList = async data => {
  const response = await API.request({
    method: 'get',
    url: `${BASE_URL}/board/special`,
    lang: data?.lang,
  });
  return response.data;
};

export const specialDetail = async data => {
  const response = await API.request({
    method: 'get',
    url: `${BASE_URL}/board/special/${data?.idx}`,
    lang: data?.lang,
  });
  return response.data;
};

export const checkEvent = async data => {
  const response = await API.request({
    method: 'post',
    url: `${BASE_URL}/event/insert`,
    data: data?.api_body,
    lang: data?.lang,
  });
  return response.data;
};
