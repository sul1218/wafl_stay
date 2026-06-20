import * as React from 'react';
import {View, TouchableOpacity, StyleSheet} from 'react-native';
import Text from '../../components/Inc/TextComponent';
import {Var} from '../../assets/styles/var'; //스타일용변수
import {useNavigation} from '@react-navigation/native';
import FastImage from 'react-native-fast-image';

const HeaderComponent = props => {
  const navigation = useNavigation();

  return (
    <View style={[styles.headerWrap, props.headerStyle]}>
      <TouchableOpacity
        style={styles.btnBack}
        onPress={() => {
          console.log('props :', props);
          if (props?.route) {
            if (props?.title === '피드' || props?.title === 'Feed') {
              navigation.navigate('Tab1', {screen: 'Main'});
            } else {
              if (
                props?.title === '예약확인' ||
                props?.title === 'Reservation confirm' ||
                props?.title === '와플스테이 소식' ||
                props?.title === 'Waffle Stay News'
              ) {
                if (props.params?.bottom === true) {
                  navigation.navigate('Tab1', {screen: 'Main'});
                } else {
                  navigation.goBack();
                }
              } else {
                navigation.navigate(props?.route);
              }
            }
          } else if (props?.bottom === true) {
            navigation.navigate('Tab1', {screen: 'Main'});
          } else {
            navigation.goBack();
          }
          // props?.route
          // ? () => navigation.navigate(props?.route)
          // : navigation.goBack()
        }}>
        <FastImage
          source={require('../../assets/img/btn_back.png')}
          style={styles.btnBackIcon}
        />
      </TouchableOpacity>
      <Text style={styles.title}>{props.title}</Text>
      {props.children && props.children}
    </View>
  );
};

export default HeaderComponent;

const styles = StyleSheet.create({
  headerWrap: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 54,
    backgroundColor: '#141319',
    borderBottomLeftRadius: 22,
    borderBottomRightRadius: 22,
    zIndex: 10,
  },
  title: {
    color: '#fff',
    fontSize: 18,
    lineHeight: 20,
    letterSpacing: 0,
    fontFamily: Var.defaultFontBold,
    marginHorizontal: 40,
    textAlign: 'center',
  },
  btnBack: {
    position: 'absolute',
    top: '50%',
    marginTop: -9.5,
    left: Var.pdH,
  },
  btnBackIcon: {
    resizeMode: 'contain',
    width: 22,
    height: 18,
  },
});
