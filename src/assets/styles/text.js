import {StyleSheet} from 'react-native';
import {Var} from './var'; //스타일용변수

const textStyles = StyleSheet.create({
  // 텍스트 관련
  container: {
    width: '100%',
    height: 120,
  },
  alertRed: {
    color: '#F00',
    fontSize: 13,
    lineHeight: 14,
    letterSpacing: 0,
    color: Var.red,
  },
  alertBlue: {
    fontSize: 13,
    lineHeight: 14,
    letterSpacing: 0,
    color: Var.blue,
  },
  alertBlack: {
    color: '#000',
    fontSize: 13,
    lineHeight: 14,
    letterSpacing: 0,
    color: Var.black,
  },
  alertGreen: {
    fontSize: 13,
    lineHeight: 14,
    letterSpacing: 0,
    color: Var.green,
  },
  alertRedB: {
    fontSize: 13,

    letterSpacing: 0,
    color: Var.red,
  },
  bold: {
    fontFamily: Var.defaultFontBold,
  },
  blueBold: {
    color: Var.blue,
    fontFamily: Var.defaultFontBold,
  },
  blue: {
    color: Var.blue,
  },
  white: {
    color: '#fff',
  },

  //list count
  listCount: {
    flexDirection: 'row',
  },
  listCountText: {
    fontSize: 20.4,
    fontFamily: Var.defaultFontBold,
    lineHeight: 24,
    letterSpacing: 0,
  },
  listCountPoint: {
    marginLeft: 5,
    color: Var.blue,
  },

  // 모달 텍스트
  modalText: {
    marginBottom: 30,
    fontSize: 16,
    textAlign: 'center',
    fontFamily: Var.defaultFontBold,
    color: '#000',
  },
  modalTextNoneTit: {
    marginTop: 30,
  },
  emptyCityList: {
    fontSize: 13,
    color: Var.black,
  },
  searchPropsText: {
    fontSize: 14,
    color: '#A9A9A9',
  },
  headersearch: {marginLeft: 8, color: '#0096FF'},
  smokingString: {marginLeft: 10},
});

export default textStyles;
