import * as React from 'react';
import {TouchableOpacity, Text, StyleSheet} from 'react-native';
import buttonStyles from '../../assets/styles/button';
import FastImage from 'react-native-fast-image';

const ButtonComponent = props => {
  return (
    <TouchableOpacity {...props} style={[buttonStyles.btn, props.style]}>
      <FastImage
        source={props.beforeIcon}
        style={[styles.beforeIcon, props.beforeIconType]}
      />
      <Text style={props.textType}>{props.children || props.title}</Text>
      <FastImage
        source={props.afterIcon}
        style={[styles.afterIcon, props.afterIconType]}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  beforeIcon: {
    //text 앞에 오는 아이콘
    marginRight: 7,
    resizeMode: 'contain',
  },
  afterIcon: {
    //text 뒤에 오는 아이콘
    marginLeft: 7,
    resizeMode: 'contain',
  },
});

export default ButtonComponent;
