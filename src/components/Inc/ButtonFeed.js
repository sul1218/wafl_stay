import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {TouchableOpacity, StyleSheet} from 'react-native';
import style from '../../assets/styles/mypage';
import {Var} from '../../assets/styles/var';
import Text from '../Inc/TextComponent';
import FastImage from 'react-native-fast-image';

const ButtonFeed = ({navigation}) => {
  const {t, i18n} = useTranslation();
  return (
    <TouchableOpacity
      style={styles.btnFeed}
      onPress={() => navigation.navigate('Upload')}>
      <FastImage
        source={require('../../assets/img/icon_feed.png')}
        style={styles.icon}
      />
      <Text style={styles.txt}>
        {t('common:feed')}
        {'\n'}
        {t('common:upload')}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  btnFeed: {
    position: 'absolute',
    bottom: 85,
    right: Var.pdH,
    zIndex: 2,
    height: 72,
    width: 72,
    backgroundColor: Var.blue,
    borderRadius: 72,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    height: 15,
    width: 15,
    resizeMode: 'contain',
  },
  txt: {
    color: '#fff',
    fontSize: 13,
    lineHeight: 14,
    textAlign: 'center',
    fontFamily: Var.defaultFontMedium,
    marginTop: 8,
  },
});

export default ButtonFeed;
