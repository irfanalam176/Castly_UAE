import { configureStore } from '@reduxjs/toolkit';
import rootReducer from '../rootReducers';
import { persistStore } from 'redux-persist';
import { authApi } from '../../services/authApi';
import { profileApi } from '../../services/profileAPI';

const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }).concat(
      authApi.middleware,
      profileApi.middleware
    )
});

const persistor = persistStore(store);

export { store, persistor };