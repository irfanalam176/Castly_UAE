import { combineReducers } from 'redux';
import userSlice from './reducers/userSlice';
import { persistReducer } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  // blacklist: ['topic'], // Exclude topicReducer from persistence
};

const rootReducer = combineReducers({
  user: userSlice,
});

export default persistReducer(persistConfig, rootReducer);