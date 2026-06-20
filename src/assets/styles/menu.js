import {StyleSheet} from 'react-native';
import {Var} from './var'; //스타일용변수

const menuStyles = StyleSheet.create({
  /*공통*/
  Tit: {
    fontSize: 15.6,
    fontWeight: '500',
    fontStyle: 'normal',
    letterSpacing: 0,
    color: Var.black,
  },
  btnClose: {
    position: 'absolute',
    right: Var.pdH,
    top: 0,
  },
  btnCloseIcon: {
    width: 15,
    height: 15,
    resizeMode: 'contain',
  },
  //메뉴 > 상단
  top: {
    backgroundColor: '#141319',
    paddingTop: 26,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    overflow: 'hidden',
  },
  topTit: {
    fontSize: 20,
    fontWeight: '600',
    fontStyle: 'normal',
    lineHeight: 26,
    letterSpacing: 0,
    color: '#ffffff',
  },
  //프로필 영역
  profile: {
    flexDirection: 'row',
  },
  profileImgArea: {
    borderRadius: 100,
    width: 54,
    aspectRatio: 1 / 1,
    marginRight: 10,
    overflow: 'hidden',
  },
  profileName: {
    color: '#fff',
    fontSize: 21.6,
    fontFamily: Var.defaultFontBold,
  },
  profileEail: {
    color: '#fff',
    fontSize: 14.4,
    marginTop: 3,
  },
  //상단 링크 영역
  linkArea: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 56,
    borderTopWidth: 0.5,
    borderTopColor: '#37363d',
    borderTopStyle: 'solid',
    marginTop: 17,
  },
  link: {
    flexDirection: 'row',
    justifyContent: 'center',
    flex: 1,
  },
  linkText: {
    color: '#fff',
    fontSize: 15.6,
    marginLeft: 6,
    alignSelf: 'center',
  },
  //로그아웃
  logout: {
    color: '#b7b7b7',
  },
  linkIcon: {
    flex: 1,
    maxWidth: 28.8,
    width: 23,
    height: 26.1,
    resizeMode: 'contain',
  },
  bellIcon: {
    maxWidth: 28.8,
    width: 20,
    height: 26.1,
    resizeMode: 'contain',
  },
  linkDivision: {
    backgroundColor: '#37363d',
    width: 1,
    height: 16,
  },
  //메뉴 카테고리
  cate: {
    paddingHorizontal: Var.pdH,
    paddingTop: 19.8,
  },
  cateWrap: {
    flexWrap: 'wrap',
    flexDirection: 'row',
  },
  cateLink: {
    textAlign: 'center',
    alignItems: 'center',
    marginTop: 33,
    width: '25%',
  },
  cateImg: {
    maxWidth: 28.8,
    width: 26,
    height: 26.1,
    resizeMode: 'contain',
  },
  cateText: {
    fontSize: 14.4,
    color: Var.black,
    textAlign: 'center',
  },
  //메뉴
  menu: {
    backgroundColor: '#e8ecf6',
    paddingHorizontal: Var.pdH,
    paddingTop: 21,
    marginTop: 34,
  },
  menuBox: {
    marginTop: 10,
    marginBottom: 20,
    borderRadius: 15,
    overflow: 'hidden',
    backgroundColor: '#fff',
    paddingHorizontal: 15,
  },
  menuLink: {
    borderTopStyle: 'solid',
    borderTopWidth: 0.5,
    borderTopColor: '#c3c9d6',
  },
  first: {
    borderTopWidth: 0,
  },
  menuText: {
    paddingVertical: 15,
    color: Var.black,
    fontSize: 15,
  },
  depth1: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  iconArrow: {
    resizeMode: 'contain',
    width: 17.4,
    height: 9,
  },
  iconArrowRight: {
    resizeMode: 'contain',
    width: 17.4,
    height: 9,
    transform: [{rotate: '-90deg'}],
  },
  isActive: {
    transform: [{rotate: '180deg'}],
  },
  depth2: {
    backgroundColor: '#f2f6ff',
    paddingHorizontal: Var.pdH,
    marginBottom: Var.pdH,
  },
  depth3: {
    backgroundColor: '#f2f6ff',
    paddingHorizontal: Var.pdH,
  },
  depth2Link: {},
  depth2Text: {
    fontSize: 15,
    letterSpacing: 0,
    color: Var.black,
    paddingVertical: 10,
  },
  subMenu: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});

export default menuStyles;
