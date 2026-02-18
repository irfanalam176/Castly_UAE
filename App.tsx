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
import { setUserProfileData } from './src/redux/reducers/userDataSlice';
import { ActivityIndicator, Text, View } from 'react-native';
import { colors } from './src/utils/colors';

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
          <PersistGate persistor={persistor}>
            <AppContent />
          </PersistGate>
        </Provider>
        <Toast />
      </GestureHandlerRootView>
    </KeyboardProvider>
  );
};

// Separate component inside Provider so hooks work
const AppContent = () => {
  const dispatch = useDispatch();
  const { isLoggedIn } = useSelector((state: any) => state.user);

  const { data, isLoading } = useGetProfileQuery(undefined, {
    skip: !isLoggedIn,
  });

  useEffect(() => {
    if (data) {
      dispatch(setUserProfileData(data.data));
    }
  }, [data]);

  if (isLoading) {
    return (
      <View style={{ flex: 1,backgroundColor:colors.primary, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={colors.white} />
      </View>
    );
  }

  return <RootNavigator />;
};

export default App;