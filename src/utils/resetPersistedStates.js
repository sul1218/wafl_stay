import AsyncStorage from '@react-native-async-storage/async-storage';
import {createNavigationContainerRef} from '@react-navigation/native';
import {resetCreators} from '../redux/action/reset.action';

export const resetAllPersistedStates = async (dispatch, navigation) => {
  dispatch(resetCreators.resetStates());
  await AsyncStorage.removeItem('@auth');
  return navigation.navigate('Tab1', {screen: 'Main'});
};

export const navigationRef = createNavigationContainerRef();
