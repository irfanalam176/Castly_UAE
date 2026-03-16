import { combineReducers } from 'redux';
import userSlice from './reducers/userSlice';
import forgotPasswordSlice from './reducers/forgotPasswordSlice';
import applicationSlice from './reducers/applicationSlice';
import profileSlice from './reducers/profileSlice';
import { persistReducer } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { authApi } from '../services/authApi';
import { profileApi } from '../services/profileAPI';
import { applicationApi } from '../services/applicationApi';
import { notificationsApi } from '../services/notificationsApi';
import onboardingSlice from './reducers/onboardingSlice';
import { signupApi } from '../services/signupApi';
const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  blacklist: [
    signupApi.reducerPath,
    authApi.reducerPath,
    profileApi.reducerPath,
    applicationApi.reducerPath,
  ],
};

const rootReducer = combineReducers({
  user: userSlice,
  forgotPassword: forgotPasswordSlice,
  application: applicationSlice,
  profile: profileSlice,
  onboarding: onboardingSlice,
  [signupApi.reducerPath]: signupApi.reducer,
  [authApi.reducerPath]: authApi.reducer,
  [profileApi.reducerPath]: profileApi.reducer,
  [applicationApi.reducerPath]: applicationApi.reducer,
  [notificationsApi.reducerPath]: notificationsApi.reducer,
});

export default persistReducer(persistConfig, rootReducer);
