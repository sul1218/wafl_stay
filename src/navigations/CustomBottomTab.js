import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  Animated,
  Platform,
  StyleSheet,
  Pressable,
} from 'react-native';
import {excepTabs} from '../config/constants/utilities';
import FastImage from 'react-native-fast-image';
import {useTranslation} from 'react-i18next';
import {Var} from '../assets/styles/var';

function CustomTabBar(props) {
  // Hooks
  const transition = useRef(new Animated.Value(0))?.current;
  const [visible, setVisible] = useState(true);
  // Variables
  const {
    state: {routes, index},
    navigation: {navigate, reset},
  } = props;
  const {t} = useTranslation();
  // Functions
  // Effect
  useEffect(() => {
    const hidden = !excepTabs?.includes(props?.name);
    setVisible(hidden);
  }, [props?.name]);
  useEffect(() => {
    if (visible) {
      Animated?.timing(transition, {
        toValue: 80,
        duration: 500,
        useNativeDriver: false,
      }).start();
    } else {
      Animated?.timing(transition, {
        toValue: 0,
        duration: 500,
        useNativeDriver: false,
      }).start();
    }
  }, [visible]);
  const handleIcon = (name, focus) => {
    switch (name) {
      case 'Tab1': {
        return (
          <FastImage
            style={[
              styles.tabLogo,
              {width: 60, height: 60, resizeMode: 'contain'},
            ]}
            source={require('../assets/img/logo_footer.png')}
          />
        );
      }
      case 'Tab2': {
        return (
          <FastImage
            style={{width: 24, height: 20, resizeMode: 'contain'}}
            source={
              name === 'Tab2' && focus === true
                ? require('../assets/img/bottom_menu_feed_on_230803.png')
                : require('../assets/img/bottom_menu_feed.png')
            }
          />
        );
      }
      case 'Tab3': {
        return (
          <FastImage
            style={{width: 24, height: 21.5, resizeMode: 'contain'}}
            source={
              name === 'Tab3' && focus === true
                ? require('../assets/img/bottom_menu_reserve_on_230803.png')
                : require('../assets/img/bottom_menu_reserve.png')
            }
          />
        );
      }
      case 'Tab4': {
        return (
          <FastImage
            style={{width: 28, height: 21.6, resizeMode: 'contain'}}
            source={
              name === 'Tab4' && focus === true
                ? require('../assets/img/bottom_menu_notice_on_230803.png')
                : require('../assets/img/bottom_menu_notice.png')
            }
          />
        );
      }
      case 'Tab5': {
        return (
          <FastImage
            style={{width: 21, height: 22, resizeMode: 'contain'}}
            source={
              name === 'Tab5' && focus === true
                ? require('../assets/img/bottom_menu_my_on_230803.png')
                : require('../assets/img/bottom_menu_my.png')
            }
          />
        );
      }
    }
  };

  const handleName = (name, focus) => {
    switch (name) {
      case 'Tab2': {
        return (
          <Text
            style={[
              styles.tabLable,
              name === 'Tab2' && focus === true ? styles.isActive : ``,
            ]}>
            {t('common:feed')}
          </Text>
        );
      }
      case 'Tab3': {
        return (
          <Text
            style={[
              styles.tabLable,
              name === 'Tab3' && focus === true ? styles.isActive : ``,
            ]}>
            {t('common:reservationDetail')}
          </Text>
        );
      }
      case 'Tab4': {
        return (
          <Text
            style={[
              styles.tabLable,
              name === 'Tab4' && focus === true ? styles.isActive : ``,
            ]}>
            {t('common:news')}
          </Text>
        );
      }
      case 'Tab5': {
        return (
          <Text
            style={[
              styles.tabLable,
              name === 'Tab5' && focus === true ? styles.isActive : ``,
            ]}>
            {t('common:myActivity')}
          </Text>
        );
      }
    }
  };

  return (
    visible && (
      <View style={styles.bottomBar}>
        {routes?.map((v, k) => {
          return (
            <Animated.View key={`tab_bar_${k}`} style={styles.bottomTabs}>
              <Pressable
                onPress={() => {
                  reset({
                    index: 0,
                    routes: [{name: v?.name}],
                  });
                }}
                style={styles.tabIconsName}
                key={k}>
                {handleIcon(v?.name, k === index)}
                {handleName(v?.name, k === index)}
              </Pressable>
            </Animated.View>
          );
        })}
      </View>
    )
  );
}
export default CustomTabBar;

const styles = StyleSheet.create({
  tabLable: {
    color: '#818181',
    marginTop: 10,
    fontSize: 13.2,
    fontFamily: Var.defaultFontBold,
    ...((Platform.OS === 'ios' && {
      bottom: 2,
    }) || {bottom: 8}),
  },
  isActive: {
    color: '#4469FF',
  },
  bottomBar: {
    width: '100%',
    height: Platform.OS === 'android' ? 74 : 84,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#141319',
    paddingBottom: Platform.OS === 'android' ? 0 : 10,
    paddingTop: Platform.OS === 'android' ? 10 : 12,
  },
  bottomTabs: {width: '20%'},
  tabLogo: {
    top: Platform.OS === 'android' ? -5 : 0,
  },
  tabIconsName: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
