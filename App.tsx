//import { StatusBar } from 'expo-status-bar';
import React from 'react';
import {Provider} from 'react-redux';
import configureStore from './src/redux/store';
import initialStates from './src/redux/store/initialStates';
import './src/config/translations/IMLocalize';
import SplashScreen from 'react-native-splash-screen';

//import { Text, View } from 'react-native';

import Navigation from './src/navigations';
import {Platform} from 'react-native';

export default function App() {
  React.useEffect(() => {
    if (Platform.OS === 'android') {
      setTimeout(() => {
        SplashScreen.hide();
      }, 3000);
    }
  }, []);

  const {store} = configureStore(initialStates);
  return (
    <Provider store={store}>
      <Navigation />
    </Provider>
  );
}
