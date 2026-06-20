import * as React from 'react';
import {Text, StyleSheet} from 'react-native';

const TextComponent = props => {
  return (
    <Text {...props} style={[styles.defaultFont, props.style]}>
      {props.children}
    </Text>
  );
};

export default TextComponent;

const styles = StyleSheet.create({
  defaultFont: {
    fontFamily: 'Pretendard-Regular',
    color: '#222133',
  },
});
