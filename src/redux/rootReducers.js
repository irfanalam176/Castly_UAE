import { combineReducers } from 'redux';
import userSlice from './reducers/userSlice';
import { persistReducer } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { authApi } from '../services/authApi';
import { profileApi } from '../services/profileAPI';
import { applicationApi } from '../services/applicationApi';

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
   blacklist: [
    authApi.reducerPath,
    profileApi.reducerPath, 
    applicationApi.reducerPath
  ],
  // blacklist: ['topic'], // Exclude topicReducer from persistence
};

const rootReducer = combineReducers({
  user: userSlice,
  [authApi.reducerPath]: authApi.reducer,
  [profileApi.reducerPath]: profileApi.reducer,
  [applicationApi.reducerPath]: applicationApi.reducer
});

export default persistReducer(persistConfig, rootReducer);