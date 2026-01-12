import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ROUTES } from './routes';

export const requestGet = (url, params, extraHeaders = {}) => {
  return new Promise((resolve, reject) => {
    axios
      .get(ROUTES.BASE_URL + url, {
        params: { ...params },
        headers: {
          Accept: 'application/json',
          ...extraHeaders,
        },
      })
      .then(response => {
        resolve(response);
      })
      .catch(error => {
        console.error('API', 'requestGet-error', error);
        reject(error);
      });
  });
};

export const requestPost = async (url, data, isFormData, addToken = false, extraHeaders = {}) => {
  const formData = isFormData ? new FormData() : data;
  const token = await AsyncStorage.getItem('isAuth'); // chaneg the key naem and also put in redux persist

  if (isFormData) {
    for (const key in data) {
      if (Object.hasOwnProperty.call(data, key)) {
        formData.append(key, data[key]);
      }
    }
  }
  return new Promise((resolve, reject) => {
    axios
      .post(ROUTES.BASE_URL + url, formData, {
        headers: {
          Accept: 'application/json',
          ...(addToken && { Authorization: `Bearer ${token}` })
        },
      })
      .then(response => {
        resolve({ data: response.data, status: response.status });
      })
      .catch(error => {
        console.error('API', 'requestPost-error', error?.response?.data);
        reject(error);
      });
  });
};

export const requestDelete = (url, data = {}, extraHeaders = {}) => {
  return new Promise((resolve, reject) => {
    axios
      .delete(ROUTES.BASE_URL + url, {
        data,
        headers: {
          Accept: 'application/json',
          ...extraHeaders,
        },
      })
      .then(response => {
        resolve({ data: response.data, status: response.status });
      })
      .catch(error => {
        console.error('API', 'requestDelete-error', error?.response?.data);
        reject(error);
      });
  });
};


export const requestPatch = async (url, data, isFormData, addToken = false, extraHeaders = {}) => {
  const formData = isFormData ? new FormData() : data;
  const token = await AsyncStorage.getItem('isAuth');
  if (isFormData) {
    for (const key in data) {
      if (Object.hasOwnProperty.call(data, key)) {
        formData.append(key, data[key]);
      }
    }
  }
  return new Promise((resolve, reject) => {
    axios
      .put(ROUTES.BASE_URL + url, formData, {
        headers: {
          Accept: 'application/json',
          ...(addToken && { Authorization: `Bearer ${token}` })
          // ...extraHeaders,
        },
      })
      .then(response => {
        //   console.log('API', base_url + url, 'requestPost-response.status', response.data);
        resolve({ data: response?.data, status: response?.status });
      })
      .catch(error => {
        console.error('API', 'requestPatch', error?.response?.data);
        reject(error);
      });
  });
};

// axios.interceptors.request.use(
//   async config => {
//     const token = await AsyncStorage.getItem('isAuth');
//     const requestConfig = config;
//     requestConfig.headers = {
//       ...config.headers,
//       ...(token && { Authorization: `Bearer ${token}` }),
//     };
//     // console.log('RESQUEST', config);
//     return requestConfig;
//   },
//   err => {
//     console.error('Error', err);
//     return Promise.reject(err);
//   },
// );
