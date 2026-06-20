import {Platform, StyleSheet} from 'react-native';
import autoMergeLevel1 from 'redux-persist/es/stateReconciler/autoMergeLevel1';
import {Var} from './var'; //스타일용변수

const button_styles = StyleSheet.create({
  btn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    width: '100%',
    height: 55,
    padding: 5,
    borderRadius: 14,
    textAlign: 'center',
  },

  //&size
  btnSm: {
    height: 48,
    borderRadius: 12,
  },
  btnWauto: {
    width: 'auto',
    paddingHorizontal: 30,
  },
  btnXs: {
    height: 42,
    borderRadius: 6,
  },
  btnSs: {
    height: 30,
    borderRadius: 6,
  },
  btnBdrNone: {
    borderRadius: 0,
  },
  calenderButtonPosition: {
    position: 'absolute',
    bottom: 20,
  },
  btnPosition: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 0 : 30,
  },
  //&color 컬러
  bgBlue: {
    backgroundColor: Var.blue,
  },
  bgBlack: {
    backgroundColor: '#141319',
  },
  bgGray: {
    backgroundColor: '#e2e2e2',
  },
  bgWhite: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: '#707070',
  },
  bgRed: {
    backgroundColor: Var.red,
  },
  lineBlue: {
    backgroundColor: '#fff',
    borderStyle: 'solid',
    borderWidth: 1,
    borderColor: Var.blue,
  },
  lineBlack: {
    backgroundColor: '#fff',
    borderStyle: 'solid',
    borderWidth: 1,
    borderColor: '#707070',
  },
  lineWhite: {
    borderWidth: 1,
    borderColor: '#fff',
    borderStyle: 'solid',
  },
  lineGray: {
    borderWidth: 1,
    borderColor: '#d8d3d3',
  },

  //shape 버튼 모양
  shapeOval: {
    borderRadius: 30,
  },
  btnDateCheck: {
    width: '15%',
    minWidth: 60,
    marginTop: 10,
    marginLeft: 6,
  },
  dateSortWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginTop: 12,
  },
  dateSortItem: {
    minWidth: 48,
    height: 36,
    padding: 5,
    marginRight: 6,
    marginBottom: 6,
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: '#d8d3d3',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dateSortItemTxt: {
    fontSize: 12,
    lineHeight: 14,
    letterSpacing: -0.55,
  },
  isSelected: {
    backgroundColor: '#222133',
  },
  isSelectedTxt: {
    color: '#fff',
  },
  roomButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },

  //버튼 wrap
  wrap: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    flexWrap: 'nowrap',
  },
  bookingListingWrap: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  wrapSpace: {
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  btn2: {
    width: '49%',
  },
  btn3: {
    width: '33%',
  },
  btnMt15: {
    marginTop: 15,
  },
  many: {
    flex: 1,
    marginHorizontal: 5,
  },
  flex1: {
    flex: 1,
  },
  // slide navigation button
  btnSlide: {
    position: 'absolute',
    bottom: 200,
    width: '100%',
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  btnSlideMain: {
    bottom: 20,
  },
  btnSlidePrev: {
    left: -18,
  },
  btnSlideNext: {
    right: -18,
  },
  iconSlide: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
  },

  //font type 폰트 컬러
  fontWhite: {
    fontFamily: Var.defaultFontBold,
    letterSpacing: 0,
    fontSize: 17,
    lineHeight: 19,
    color: '#fff',
    textAlign: 'center',
  },
  fontBlue: {
    fontFamily: Var.defaultFontBold,
    letterSpacing: 0,
    fontSize: 17,
    lineHeight: 19,
    color: Var.blue,
    textAlign: 'center',
  },
  fontBlack: {
    fontFamily: Var.defaultFontBold,
    letterSpacing: 0,
    fontSize: 17,
    lineHeight: 19,
    color: Var.black,
    textAlign: 'center',
  },
  fontGray: {
    fontFamily: Var.defaultFontBold,
    letterSpacing: 0,
    fontSize: 17,
    lineHeight: 19,
    color: '#818181',
    textAlign: 'center',
  },
  //font size 폰트 사이즈
  font15: {
    fontSize: 15,
    lineHeight: 17,
  },
  font13: {
    fontSize: 13,
    lineHeight: 15,
  },
  font12: {
    fontSize: 12,
  },
  ico: {
    paddingHorizontal: 8,
    fontSize: 18,
    lineHeight: 24,
    letterSpacing: 0,
    color: '#222133',
  },
  txt: {
    paddingHorizontal: 4,
    fontSize: 15,
    lineHeight: 18,
    letterSpacing: 0,
    color: '#222133',
  },
  // 달력
  datePickWrap: {
    flexDirection: 'row',
    flex: 1,
    alignItems: 'center',
  },
  btnDatePick: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 55,
    marginTop: 10,
    paddingHorizontal: 8,
    borderRadius: 12,
    backgroundColor: '#f1f1f1',
    fontSize: 14,
  },
  btnDatePickIcon: {
    marginLeft: 'auto',
    marginRight: 5,
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
  // 헤더
  btnRefreshWrap: {
    position: 'absolute',
    top: 14,
    right: Var.pdH,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnRefreshImg: {
    width: 16,
    aspectRatio: 1 / 1,
    resizeMode: 'contain',
  },
  btnRefreshTxt: {
    marginLeft: 10,
    fontSize: 15,
    letterSpacing: 0,
    color: '#fff',
  },
  //아이콘
  iconSearch: {
    height: 20,
    width: 20,
  },
  iconArrow: {
    width: 10,
    height: 16,
    marginTop: 3,
  },
  iconImg: {
    width: 15,
    height: 15,
  },
  iconList: {
    width: 13.08,
    height: 14.52,
  },

  //select box
  dropdownWrap: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  dropdownFull: {
    width: '95%',
    height: 48,
    backgroundColor: '#f1f1f1',
    borderRadius: 12,
    marginBottom: 10,
    alignSelf: 'center',
  },
  dropdownFull2: {
    width: '100%',
    height: 55,
    backgroundColor: '#f1f1f1',
    borderRadius: 12,
    marginBottom: 10,
    alignSelf: 'center',
  },
  dropdownTit: {
    fontSize: 13,
    lineHeight: 30,
    letterSpacing: 0,
    marginRight: 6,
  },

  //butto like 좋아요 버튼
  btnLike: {
    position: 'absolute',
    right: 10,
    top: 10,
    zIndex: 2,
  },
  btnLikeIcon: {
    height: 26,
    aspectRatio: 1 / 1,
    resizeMode: 'contain',
  },

  //체크박스 checkbox
  checkboxWrap: {
    marginRight: 20,
    paddingVertical: 3,
  },
  checkbox: {
    borderRadius: 3,
    borderColor: '#d8d3d3',
  },
  checked: {
    borderRadius: 3,
    borderColor: Var.blue,
  },
  chkekboxLabel: {
    fontSize: 13,
    color: Var.black,
    textDecorationLine: 'none',
    // marginLeft: -10,
  },
  checkInCheckOut: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  snsLoginButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  btnWrap: {
    paddingHorizontal: 10,
    paddingTop: 18,
  },
});

export default button_styles;
