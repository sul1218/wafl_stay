import {StyleSheet} from 'react-native';
import {Var} from './var'; //스타일용변수

const Styles = StyleSheet.create({
  inputArea: {
    paddingLeft: 8,
    flexDirection: 'row',
    marginTop: 10,
  },
  chekboxWarp: {
    flexWrap: 'wrap',
  },
  comTextInput: {
    height: 55,
    marginTop: 10,
    paddingHorizontal: Var.pdH,
    borderRadius: 12,
    backgroundColor: '#f1f1f1',
    color: '#222',
    fontSize: 14,
    maxWidth: '100%',
  },
  comTextInputSm: {
    height: 35,
    paddingHorizontal: Var.pdH,
    borderRadius: 12,
    color: '#222',
    fontSize: 14,
    backgroundColor: '#fff',
    borderStyle: 'solid',
    borderWidth: 1,
    borderColor: '#d8d3d3',
  },
  comTextInputLg: {
    width: '100%',
    height: 120,
    padding: Var.pdH,
    borderRadius: 12,
    color: '#222',
    fontSize: 14,
    backgroundColor: '#f1f1f1',
    textAlignVertical: 'top',
  },
  comTextInputCnt: {
    flex: 1,
    textAlign: 'right',
    paddingHorizontal: 8,
    marginTop: 5,
  },
  comTextLabel: {
    paddingLeft: 8,
    fontSize: 15,
    lineHeight: 16,
    letterSpacing: 0,
    color: '#222',
  },
  comTextLabelSub: {
    fontSize: 12,
    lineHeight: 17.4,
    letterSpacing: 0,
    color: '#999999',
  },
  comTextLabelline: {
    borderBottomWidth: 1,
    borderBottomStyle: 'solid',
    borderBottomColor: '#ebe5e5',
    paddingBottom: 13,
    marginBottom: 16,
    marginTop: 10,
  },
  drop: {
    marginTop: 10,
    marginBottom: 0,
  },
  comTextDateLabel: {
    paddingLeft: 0,
  },
  wrapTextInput: {
    flexBasis: 240,
  },
  wrapTextInputEmail: {
    flexBasis: 260,
  },
  comTextInputFlex: {
    flex: 1,
  },
  textInputComment: {
    marginTop: 8,
    color: '#999999',
    fontsize: 13,
  },
  inputBox: {
    marginTop: 24,
  },

  inputDisplayNone: {
    display: 'none',
  },

  lengthCount: {
    fontSize: 13.2,
    lineHeight: 16,
    color: '#666666',
    marginTop: 3,
    textAlign: 'right',
  },

  allCheckWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 35,
    paddingBottom: 12,
    marginBottom: 12,
    paddingHorizontal: 4,
    borderStyle: 'solid',
    borderBottomWidth: 1,
    borderColor: '#dedede',
  },
  checkWrap: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
    width: '100%',
  },
  checkbox: {
    width: 18,
    height: 18,
    marginRight: 4,
    borderStyle: 'solid',
    borderWidth: 1,
    borderColor: '#dedede',
  },
  checkTxt: {
    fontSize: 15,
    lineHeight: 16,
    letterSpacing: -1.4,
    color: '#333',
  },
  //select Tag
  selectTag: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  selectTagBtn: {
    height: 35,
    marginRight: 5,
    marginBottom: 5,
    width: 'auto',
    paddingHorizontal: 16,
    borderRadius: 10,
  },
  selectTagBtnFont: {
    color: '#000',
  },

  //addfile
  addFile: {
    position: 'relative',
  },
  addFileDel: {
    position: 'absolute',
    right: Var.pdH,
    top: 0,
    zIndex: 2,
  },
  addFileDelIcon: {
    resizeMode: 'contain',
    width: 40,
    height: 40,
  },
  addFileThumb: {
    resizeMode: 'contain',
    maxWidth: '100%',
    maxHeight: 230,
    minHeight: 230,
    marginBottom: 10,
  },
  addFileText: {
    textAlign: 'center',
    marginBottom: 20,
    fontSize: 14.4,
    lineHeight: 20.4,
  },

  // profile
  imgProfileThumb: {
    resizeMode: 'contain',
    width: 180,
    height: 180,
    borderRadius: 180,
  },
  btnCamera: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    zIndex: 2,
  },
  iconCamera: {
    resizeMode: 'contain',
    width: 54,
    height: 54,
  },
});

export default Styles;
