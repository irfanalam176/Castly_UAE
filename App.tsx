import React, { useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import RootNavigator from './src/navigation/RootNavigator';
import { Provider } from 'react-redux';
import { store, persistor } from './src/redux/stores/store';
import { PersistGate } from 'redux-persist/integration/react';
import { StatsCard } from './src/components/StatsCard';
import Toast from 'react-native-toast-message';
import { KeyboardProvider } from "react-native-keyboard-controller";
import { GoogleSignin } from '@react-native-google-signin/google-signin';
// import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { GOOGLE_CLIENT_ID } from '@env';

// // GoogleSignin.configure({
//   webClientId: GOOGLE_CLIENT_ID,
//   // offlineAccess: true,
// });


const App = () => {
    useEffect(() => {
    GoogleSignin.configure({
      webClientId:GOOGLE_CLIENT_ID,
      offlineAccess:true 
    });
  }, []);

  return (
    <KeyboardProvider>
      <GestureHandlerRootView style={{ flex: 1 }}>
      <Provider store={store}>
        <StatsCard />
        <PersistGate persistor={persistor}>
          <RootNavigator />
        </PersistGate>
      </Provider>
      <Toast />
    </GestureHandlerRootView>
    </KeyboardProvider>
  );
};

export default App;