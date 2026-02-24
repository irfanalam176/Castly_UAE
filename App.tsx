import React, { useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import RootNavigator from './src/navigation/RootNavigator';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { store, persistor } from './src/redux/stores/store';
import { PersistGate } from 'redux-persist/integration/react';
import { StatsCard } from './src/components/StatsCard';
import Toast from 'react-native-toast-message';
import { KeyboardProvider } from "react-native-keyboard-controller";
import { GoogleSignin } from '@react-native-google-signin/google-signin';
// import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { GOOGLE_CLIENT_ID } from '@env';
import { useGetProfileQuery } from './src/services/profileAPI';
import { setUserProfileData, UserDataState } from './src/redux/reducers/userDataSlice';
import { ActivityIndicator, Text, View } from 'react-native';
import { colors } from './src/utils/colors';
import SplashScreen from 'react-native-splash-screen';
// // // GoogleSignin.configure({
// //   webClientId: GOOGLE_CLIENT_ID,
// //   // offlineAccess: true,
// // });
// const dispatch = useDispatch();
//   const { isLoggedIn,hasCompletedKyc } = useSelector((state: any) => state.user);

//   const { data, isLoading, isFetching } = useGetProfileQuery(undefined, {
//     skip: !isLoggedIn,
//   });

//   if(data){
//     dispatch(setUserProfileData(data.data));
//   }

// const App = () => {
//     useEffect(() => {
//     GoogleSignin.configure({
//       webClientId:GOOGLE_CLIENT_ID,
//       offlineAccess:true 
//     });
//   }, []);

//   return (
//     <KeyboardProvider>
//       <GestureHandlerRootView style={{ flex: 1 }}>
//       <Provider store={store}>
//         <StatsCard />
//         <PersistGate persistor={persistor}>
//           <RootNavigator />
//         </PersistGate>
//       </Provider>
//       <Toast />
//     </GestureHandlerRootView>
//     </KeyboardProvider>
//   );
// };

// export default App;


// Inner component — lives INSIDE the Provider
const AppContent = () => {
const [isReady, setIsReady] = React.useState(false);
  return (
    <PersistGate persistor={persistor} onBeforeLift={() => setIsReady(true)}>
      {isReady && <RootNavigator onReady={() => SplashScreen.hide()} />}
    </PersistGate>
  );
};

// Outer component — sets up Provider and GoogleSignin
const App = () => {
  useEffect(() => {
    GoogleSignin.configure({
      webClientId: GOOGLE_CLIENT_ID,
      offlineAccess: true,
    });
  }, []);

  return (
    <KeyboardProvider>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <Provider store={store}>
          <AppContent />
        </Provider>
        <Toast />
      </GestureHandlerRootView>
    </KeyboardProvider>
  );
};

export default App;