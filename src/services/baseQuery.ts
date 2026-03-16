import { fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { setTokens, logout } from '../redux/reducers/userSlice';
import { ROUTES } from './routes';

const rawBaseQuery = fetchBaseQuery({
  baseUrl: ROUTES.BASE_URL,
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as any).user.accessToken;
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
    return headers;
  },
});

export const baseQueryWithReauth = async (args: any, api: any, extraOptions: any) => {
  let result = await rawBaseQuery(args, api, extraOptions);

  if (result.error?.status === 401) {
    try {
      const storedRefreshToken = (api.getState() as any).user.refreshToken;
      if (!storedRefreshToken) {
        api.dispatch(logout());
        return result;
      }

      const refreshResult = await rawBaseQuery(
        {
          url: ROUTES.refresh_token,
          method: 'POST',
          body: { refreshToken: storedRefreshToken },
        },
        api,
        extraOptions,
      );

      if (refreshResult.data) {
        const { accessToken, refreshToken } = (refreshResult.data as any).tokens;
        api.dispatch(setTokens({ accessToken, refreshToken }));
        result = await rawBaseQuery(args, api, extraOptions);
      } else {
        api.dispatch(logout());
      }
    } catch (err) {
      api.dispatch(logout());
    }
  }

  return result;
};
