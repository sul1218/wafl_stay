import {StyleSheet, Platform} from 'react-native';
import {Var} from './var'; //스타일용변수

const Styles = StyleSheet.create({
  header: {
    paddingTop: Var.pdH,
    marginBottom: 4,
    marginTop: 40,
    fontFamily: Var.defaultFontBold,
    fontSize: 22,
    lineHeight: 28,
    letterSpacing: 0,
    color: '#0d0d0f',
  },
  btnLogin: {
    marginTop: 10,
  },
  btnSend: {
    flexGrow: 2,
    flexShrink: 0,
    flexBasis: 50,
    marginLeft: 7,
    marginTop: 10,
  },
  btnSendTxt: {
    fontSize: 15,
    fontFamily: Var.defaultFont,
    color: Var.blue,
    lineHeight: 18,
    textAlign: 'center',
  },
  btnPwResetTxt: {
    fontSize: 15,
    lineHeight: 20,
    letterSpacing: 0,
    textAlign: 'center',
    color: '#37363d',
    fontWeight: '500',
  },
  btnSnsWrap: {
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderStyle: 'solid',
    borderBottomWidth: 1,
    borderColor: '#dedede',
  },
  btnSns: {
    paddingHorizontal: 5,
  },
  btnSnsIcon: {
    resizeMode: 'contain',
    width: 64,
    height: 64,
  },
  comment: {
    marginTop: 32,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0,
    textAlign: 'center',
    color: '#666',
  },
  comment2: {
    marginTop: 15,
    marginBottom: 17,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0,
    color: '#666',
  },
  btnDetail: {
    width: '10%',
    alignItems: 'flex-end',
  },
  btnDetailTxt: {
    textDecorationLine: 'underline',
    fontSize: 13,
    lineHeight: 14,
    letterSpacing: -1.2,
    color: '#818181',
  },
  pageBottom: {
    marginBottom: 30,
  },
  languageChanger: {
    width: '100%',
    position: 'absolute',
    ...Platform.select({
      ios: {
        marginTop: 0,
      },
      android: {
        marginTop: 20,
      },
    }),
  },
});

export default Styles;
