import * as React from 'react';
import {View,Text,StyleSheet} from 'react-native';
import {Var} from '../../assets/styles/var';
import FastImage from 'react-native-fast-image';

const EmptyComponent = props => {
  return (
    <View style={[styles.emptyWrap]}>
      <FastImage
        source={require('../../assets/img/img_noplan.png')}
        style={styles.image}
      />
      <View style={styles.textBox}>
        <Text style={styles.text}>{props.children && props.children}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  emptyWrap: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Var.pdH,
    paddingTop: 100,
    paddingBottom: 100,
  },
  image: {
    width: 93,
    height: 53,
    resizeMode: 'contain',
  },
  textBox: {
    marginTop: 23,
  },
  text: {
    fontSize: 15,
    fontFamily: Var.defaultFontBold,
    lineHeight: 18,
    letterSpacing: 0,
    color: '#707070',
    textAlign: 'center',
  },
});

export default EmptyComponent;
