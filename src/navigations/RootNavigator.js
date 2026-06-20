import * as React from 'react';
import {Platform} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {useNavigation} from '@react-navigation/native';

import StackNavigator from './tab'; //홈
import StackNavigator2 from './tab2'; //피드
import StackNavigator3 from './tab3'; //예약내역
import StackNavigator4 from './tab4'; //소식
import StackNavigator5 from './tab5'; //나의활동
import {useTranslation} from 'react-i18next';
import FastImage from 'react-native-fast-image';
import CustomTabBar from './CustomBottomTab';
import {excepTabs} from '../config/constants/utilities';

const Tab = createBottomTabNavigator();

const RootNavigator = props => {
  const navigation = useNavigation();
  const {t} = useTranslation();
  const {name} = props;

  return (
    <Tab.Navigator
      initialRouteName="Tab1"
      screenOptions={{
        tabBarActiveTintColor: '#4469FF',
        unmountOnBlur: true,
        showIcon: false,
        tabBarLabelStyle: {
          fontSize: 13.2,
          position: 'absolute',
          bottom: Platform.OS === 'android' ? 0 : -10,
        },
        tabBarIconStyle: {
          ...((Platform.OS === 'ios' && {
            bottom: 2,
          }) || {bottom: 8}),
        },
        tabBarStyle: {
          ...((Platform.OS === 'ios' && {
            height: 94,
          }) || {height: 70}),
          backgroundColor: '#141319',
          borderTopWidth: 0,
        },
      }}>
      <Tab.Screen
        name="Tab2"
        component={StackNavigator2}
        options={route => ({
          tabBarStyle: {
            display: excepTabs?.includes(name) ? 'none' : null,
            backgroundColor: excepTabs?.includes(name)
              ? 'transparent'
              : '#141319',
          },
          title: t('common:feed'),
          headerShown: false,
          tabBarIcon: () => {
            return (
              <FastImage
                style={{width: 28.8, height: 23.4, resizeMode: 'contain'}}
                source={
                  route?.navigation?.isFocused()
                    ? require('../assets/img/bottom_menu_feed_on_230803.png')
                    : require('../assets/img/bottom_menu_feed.png')
                }
              />
            );
          },
        })}
      />
      <Tab.Screen
        name="Tab3"
        component={StackNavigator3}
        options={route => ({
          title: t('common:reservationDetail'),
          tabBarStyle: {
            display: excepTabs?.includes(name) ? 'none' : null,
            backgroundColor: excepTabs?.includes(name)
              ? 'transparent'
              : '#141319',
          },
          headerShown: false,
          tabBarIcon: () => {
            return (
              <FastImage
                style={{width: 28.8, height: 24.9, resizeMode: 'contain'}}
                source={
                  route?.navigation?.isFocused()
                    ? require('../assets/img/bottom_menu_reserve_on_230803.png')
                    : require('../assets/img/bottom_menu_reserve.png')
                }
              />
            );
          },
        })}
      />
      <Tab.Screen
        name="Tab1"
        component={StackNavigator}
        options={route => ({
          tabBarStyle: {
            display: excepTabs?.includes(name) ? 'none' : null,
            backgroundColor: excepTabs?.includes(name)
              ? 'transparent'
              : '#141319',
          },
          title: t('common:home'),
          headerShown: false,
          tabBarLabelStyle: {display: 'none'},
          tabBarIcon: () => {
            return (
              <FastImage
                style={{width: 54, height: 54, resizeMode: 'contain'}}
                source={require('../assets/img/logo_footer.png')}
              />
            );
          },
        })}
        listeners={{
          tabPress: e => {
            // Prevent default action
            e.preventDefault();
            navigation.navigate('Tab1', {screen: 'Main'});
          },
        }}
      />
      <Tab.Screen
        name="Tab4"
        component={StackNavigator4}
        options={route => ({
          tabBarStyle: {
            display: excepTabs?.includes(name) ? 'none' : null,
            backgroundColor: excepTabs?.includes(name)
              ? 'transparent'
              : '#141319',
          },
          title: t('common:news'),
          headerShown: false,
          tabBarIcon: () => {
            return (
              <FastImage
                style={{width: 34.5, height: 25.32, resizeMode: 'contain'}}
                source={
                  route?.navigation?.isFocused()
                    ? require('../assets/img/bottom_menu_notice_on_230803.png')
                    : require('../assets/img/bottom_menu_notice.png')
                }
              />
            );
          },
        })}
      />
      <Tab.Screen
        name="Tab5"
        component={StackNavigator5}
        options={route => ({
          tabBarStyle: {
            display: excepTabs?.includes(name) ? 'none' : null,
            backgroundColor: excepTabs?.includes(name)
              ? 'transparent'
              : '#141319',
          },
          title: t('common:myActivity'),
          headerShown: false,
          tabBarIcon: () => {
            return (
              <FastImage
                style={{width: 25.2, height: 24.9, resizeMode: 'contain'}}
                source={
                  route?.navigation?.isFocused()
                    ? require('../assets/img/bottom_menu_my_on_230803.png')
                    : require('../assets/img/bottom_menu_my.png')
                }
              />
            );
          },
        })}
      />
    </Tab.Navigator>
  );
};

export default RootNavigator;
