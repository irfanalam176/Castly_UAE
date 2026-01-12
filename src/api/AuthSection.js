import { requestPost, requestGet } from '../services';
import { ROUTES } from '../services/routes';

export const Registration = async ({ payload, resolve, reject }) => {
  try {
    const response = await requestPost(ROUTES.Sign_up, payload, false);
    resolve(response.data);
  } catch (error) {
    reject(error?.response?.data || error);
  }
};

export const LoginUser = async ({ payload, resolve, reject }) => {
  try {
    const response = await requestPost(ROUTES.Login, payload, false);
    resolve(response.data);
  } catch (error) {
    reject(error?.response?.data || error);
  }
};

export const VerifyOtp = async ({ payload, resolve, reject }) => {
  try {
    const response = await requestPost(ROUTES.VERIFY_OTP, payload, false);
    resolve(response.data);
  } catch (error) {
    reject(error);
  }
};
export const resendOtp = async ({ payload, resolve, reject }) => {
  try {
    const response = await requestPost(ROUTES.sendOtp, payload, false);
    resolve(response.data);
  } catch (error) {
    reject(error);
  }
};

export const GetLanguage = async ({ resolve, reject }) => {
  try {
    const response = await requestGet(ROUTES.languages);
    resolve(response?.data);
  } catch (error) {
    reject(error);
    console.log('--------error', error);
  }
};
export const GetTopicList = async ({ resolve, reject }) => {
  try {
    const response = await requestGet(ROUTES.categories);
    resolve(response?.data);
  } catch (error) {
    reject(error);
    console.log('--------error', error);
  }
};

export const userSetting = async ({ payload, resolve, reject }) => {
  try {
    const response = await requestPost(ROUTES.userSetting, payload, false);
    resolve(response.data);
  } catch (error) {
    reject(error);
  }
};
export const storePublicKey = async ({ payload, resolve, reject }) => {
  try {
    const response = await requestPost(ROUTES.faceLoginId, payload, false);
    resolve(response.data);
  } catch (error) {
    reject(error);
  }
};
export const signInFaceId = async ({ payload, resolve, reject }) => {
  try {
    const response = await requestPost(ROUTES.verifyLoginId, payload, false);
    resolve(response.data);
  } catch (error) {
    reject(error);
  }
};

export const getUserProfile = async ({ payload, resolve, reject }) => {
  try {
    const response = await requestPost(ROUTES.getUserData, payload, false);
    resolve(response.data);
  } catch (error) {
    reject(error);
  }
};
export const updateUserProfile = async ({ payload, resolve, reject }) => {
  try {
    const response = await requestPost(ROUTES.updateUserData, payload, true);
    resolve(response.data);
  } catch (error) {
    reject(error);
  }
};

export const getUserByMangerId = async ({ payload, resolve, reject }) => {
  try {
    const response = await requestPost(ROUTES.getMangerUser, payload, false);
    resolve(response.data);
  } catch (error) {
    reject(error);
  }
};

export const forgetPassword = async ({ payload, resolve, reject }) => {
  try {
    const response = await requestPost(ROUTES.forgetPassword, payload, false);
    resolve(response.data);
  } catch (error) {
    reject(error);
  }
};

export const VerifyOtpEmail = async ({ payload, resolve, reject }) => {
  try {
    const response = await requestPost(ROUTES.VerifyOtpEmail, payload, false);
    resolve(response.data);
  } catch (error) {
    reject(error);
  }
};
export const VerifyResetPassword = async ({ payload, resolve, reject }) => {
  try {
    const response = await requestPost(ROUTES.resetPassword, payload, false);
    resolve(response.data);
  } catch (error) {
    reject(error);
  }
};
