import { Alert } from 'react-native';
import { requestDelete, requestGet, requestPatch, requestPost } from '../services';
import { ROUTES } from '../services/routes';
// import he from 'he'

export const addUserData = async ({ payload, resolve, reject }) => {
  try {
    const response = await requestPost(ROUTES.add_user_data, payload, false, true)
    resolve(response.data);
  } catch (error) {
    reject(error?.response?.data || error);
  }
};

export const createBundleSkills = async ({ payload, resolve, reject }) => {
  try {
    const response = await requestPost(ROUTES.create_skills_bundle, payload, false, true);
    resolve(response.data);
  } catch (error) {
    reject(error);
  }
};

export const addUserBankDetails = async ({ payload, resolve, reject }) => {
  try {
    const response = await requestPost(ROUTES.portfolio_bank_accounts, payload, false, true);
    resolve(response.data);
  } catch (error) {
    reject(error);
  }
};

export const filesPresign = async ({ payload, resolve, reject }) => {
  try {
    const response = await requestPost(ROUTES.files_presign, payload, false, true);
    resolve(response.data);
  } catch (error) {
    reject(error);
  }
};

export const uploadBulkMedia = async ({ payload, resolve, reject }) => {
  try {
    const response = await requestPost(ROUTES.portfolio_create_bulk_media, payload, false, true);
    resolve(response.data);
  } catch (error) {
    reject(error);
  }
};

//PUT
export const updateMeasurements = async ({ payload, resolve, reject }) => {
  try {
    const response = await requestPatch(ROUTES.portfolio_create_or_update_measurement, payload, false, true);
    resolve(response.data);
  } catch (error) {
    reject(error);
  }
};
