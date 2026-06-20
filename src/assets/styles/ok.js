import {StyleSheet} from 'react-native';
import {Var} from './var'; //스타일용변수

const commonStyles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Var.pdH,
  },
  txt: {
    fontSize: 16,
    fontFamily: Var.defaultFontBold,
    lineHeight: 24,
    letterSpacing: 0,
    textAlign: 'center',
  },
  point: {
    color: Var.blue,
    fontFamily: Var.defaultFontBold,
  },
  failure: {
    color: Var.red,
    fontFamily: Var.defaultFontBold,
  },
  img: {
    height: 100,
    aspectRatio: 5 / 3,
    resizeMode: 'contain',
  },
  txtWrap: {
    marginTop: 36,
    marginBottom: 30,
    fontSize: 16,
    fontFamily: Var.defaultFontBold,
    lineHeight: 24,
    letterSpacing: 0,
    textAlign: 'center',
  },
  btnWrap: {},

  //무통장입금 정보 Bank transfer information
  infoBox: {
    padding: Var.pdH,
    paddingBottom: 6,
    backgroundColor: Var.skyblue,
    borderRadius: 10,
    marginTop: 24,
  },
  infoWrap: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingBottom: 12,
  },
  infoLabel: {
    width: 75,
    paddingRight: 10,
    fontSize: 14,
    lineHeight: 17,
    color: '#666666',
  },
  infoTxt: {
    flex: 1,
    fontSize: 16,
    lineHeight: 19,
    fontFamily: Var.defaultFontBold,
  },
});

export default commonStyles;
