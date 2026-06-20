import React, {useEffect, useState} from 'react';
import {LinkingOptions, NavigationContainer} from '@react-navigation/native';
import {navigationRef} from '../utils/resetPersistedStates';
import RootNavigator from './RootNavigator';
import NavigationService from './NavigationService';
import LinkMove from './LinkMove';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useDispatch, useSelector} from 'react-redux';
import {loginCreators} from '../screen/Member/Login/redux/login.action';

const Navigation = () => {
  const [routeName, setRouteName] = useState<any>({});
  const {loginUser} = useSelector(state => state.user);
  const dispatch = useDispatch();
  useEffect(() => {
    checkToken();
  }, [loginUser]);
  const checkToken = async () => {
    const userToken = await AsyncStorage.getItem('@auth');
    if (userToken && loginUser.refreshToken) {
      dispatch(
        loginCreators.userRefreshToken({
          refresh: loginUser?.refreshToken,
        }),
      );
    }
  };
  const linking: LinkingOptions = {
    prefixes: ['kakaoc30f0edc49dc3af0c685d091cc2e80a0://'],
    config: {
      screens: {
        Screen2: 'kakaolink',
      },
    },
  };

  return (
    <NavigationContainer
      ref={navigationRef}
      onReady={() => {
        return (
          setRouteName(navigationRef?.current?.getCurrentRoute()?.name),
          NavigationService.setTopLevelNavigator(navigationRef)
        );
      }}
      onStateChange={async () => {
        const currentRouteName: any = navigationRef?.current
          ? navigationRef?.current?.getCurrentRoute()?.name
          : '';
        return setRouteName(currentRouteName);
      }}
      linking={linking}>
      {/* Deep link movement processing page */}
      <LinkMove />
      {/* Deep link movement processing page */}

      <RootNavigator name={routeName} />
    </NavigationContainer>
  );
};

export default Navigation;
