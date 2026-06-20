import * as React from 'react';
import {StyleSheet, View} from 'react-native';
import FastImage from 'react-native-fast-image';

const fullImgComponent = props => {
  return (
    <View style={[styles.imgWrap, props.style]}>
      <FastImage
        source={{uri: props.source}}
        style={[styles.fullImg, props.imgType]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  //이미지 full
  fullImg: {
    resizeMode: 'cover',
    minWidth: '100%',
    minHeight: '100%',
    maxWidth: '100%',
    //maxHeight:"100%",
    alignSelf: 'center',
  },
  imgWrap: {
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
});

export default fullImgComponent;
