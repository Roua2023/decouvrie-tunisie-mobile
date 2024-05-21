/* eslint-disable @typescript-eslint/no-unused-vars */
import axios from 'axios';
import {API_STAGING_URL, API_PROD_URL} from '../config/constants';

const axiosInstance = axios.create({
  baseURL: API_STAGING_URL,
  //baseURL:API_PROD_URL,
});

axiosInstance.interceptors.response.use(
  response => response,
  error =>
    Promise.reject(
      (error.response && error.response.data) || 'Something went wrong',
    ),
);

export default axiosInstance;
