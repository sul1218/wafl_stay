import * as React from 'react';
import {TouchableOpacity, StyleSheet} from 'react-native';
import {Var} from '../../assets/styles/var';
import FastImage from 'react-native-fast-image';

const ButtonTop = props => {
  return (
    <TouchableOpacity style={[styles.btnTop, props.style]} {...props}>
      <FastImage
        source={require('../../assets/img/icon_top.png')}
        style={styles.icon}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  btnTop: {
    position: 'absolute',
    bottom: 10,
    right: Var.pdH,
    zIndex: 2,
  },
  icon: {
    height: 72,
    width: 72,
    resizeMode: 'contain',
  },
});

export default ButtonTop;
