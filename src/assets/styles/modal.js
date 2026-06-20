import {StyleSheet} from 'react-native';
import {Var} from './var'; //스타일용변수

const modalStyles = StyleSheet.create({
  // 모달
  modalButton: {
    borderRadius: 20,
    padding: 10,
    marginLeft: 10,
    elevation: 2,
    minWidth: '50%',
  },
  modalButtonOpen: {
    backgroundColor: '#F194FF',
  },
  modalButtonClose: {
    backgroundColor: '#ccc',
  },
  modalText: {
    marginBottom: 15,
    fontSize: 16,
    textAlign: 'center',
    fontFamily: Var.defaultFontBold,
  },
  modalButtonTextStyle: {
    color: '#1f1f1f',
    textAlign: 'center',
    fontFamily: Var.defaultFont,
  },

  //modal type : align bottom
  bottom: {
    justifyContent: 'flex-end',
  },
  bottomView: {
    width: '100%',
    borderBottomRightRadius: 0,
    borderBottomLeftRadius: 0,
    margin: 0,
    paddingHorizontal: Var.pdH,
    paddingVertical: 21,
  },
  bottomViewFilter: {
    flex: 1,
    width: '100%',
  },
  bottomTitle: {
    fontSize: 16.8,
    fontFamily: Var.defaultFontMedium,
    lineHeight: 28,
    letterSpacing: 0,
    textAlign: 'left',
    marginBottom: 10,
  },
});

export default modalStyles;
