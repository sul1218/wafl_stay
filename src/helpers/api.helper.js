import axios from 'axios';
import React from 'react';
import {ACCESS_KEY, SECRET_KEY} from '../config';
import {SHA256} from 'crypto-js';
import AsyncStorage from '@react-native-async-storage/async-storage';

function getTimestampInMilliSeconds() {
  return Math.floor(Date.now());
}

export class API extends React.Component {
  static async headers(key) {
    const headers = {
      'content-type': 'application/json; charset=utf-8',
      'x-ncp-apigw-timestamp': getTimestampInMilliSeconds(),
      'x-ncp-iam-access-key': ACCESS_KEY,
      'x-ncp-apigw-signature-v2': SHA256(
        SECRET_KEY + getTimestampInMilliSeconds() + ACCESS_KEY,
      ).toString(),
      Authorization: '',
    };

    if (key) {
      headers['lang_cd'] = key === 'en' ? 'en-US' : 'ko-KR';
    }

    const userToken = await AsyncStorage.getItem('@auth');
    if (userToken) {
      headers['authorization'] = `Bearer ${userToken}`;
    }

    return headers;
  }

  static async request(options) {
    options.headers = await this.headers(options?.lang);

    const request = axios(options)
      .then(response => {
        return response;
      })
      .catch(error => {
        if (
          error.response &&
          (error.response.status === 400 || error.response.status === 500)
        ) {
          alert(
            options?.lang === 'en'
              ? 'An error occurred while communicating with the server.  \n If the problem persists, please contact customer service.'
              : '서버와의 통신 중 오류가 발생하였습니다. \n 문제가 계속되면 고객센터로 문의 바랍니다.',
          );
        }
        return error;
      });

    return request;
  }
}
