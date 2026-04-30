// apiReset.ts
import { authApi } from './authApi';
import { profileApi } from './profileAPI';
import { applicationApi } from './applicationApi';
import { notificationsApi } from './notificationsApi';
import { messageApi } from './messageApi';
import { paymentApi } from './paymentApi';
import { publicPlateformApi } from './publicPlateformApi';

export const resetAllApis = (dispatch: any) => {
  const apis = [
    authApi,
    profileApi,
    applicationApi,
    notificationsApi,
    messageApi,
    paymentApi,
    publicPlateformApi,
  ];
  
  apis.forEach(api => dispatch(api.util.resetApiState()));
};