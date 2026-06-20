import {StyleSheet} from 'react-native';
import {Var} from './var'; //스타일용변수

const style = StyleSheet.create({
  header: {
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
  top: {
    padding: Var.pdH,
    borderStyle: 'solid',
    borderTopWidth: 1,
    borderColor: '#37363d',
    overflow: 'hidden',
    backgroundColor: '#141319',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    flexDirection: 'row',
    alignItems: 'center',
  },
  myActivityUser: {
    padding: Var.pdH,
    borderStyle: 'solid',
    borderTopWidth: 1,
    borderColor: '#37363d',
    overflow: 'hidden',
    backgroundColor: '#141319',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  topProfile: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileTxt: {
    maxWidth: '62%',
  },
  profileBox: {
    paddingHorizontal: Var.pdH,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  profileNameBox: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    flexWrap: 'nowrap',
  },
  profileName: {
    color: '#fff',
    fontSize: 21.6,
    fontFamily: Var.defaultFontBold,
    marginRight: 10,
  },
  profileEmail: {
    color: '#fff',
    fontSize: 14.4,
    marginTop: 3,
  },
  IconLogout: {
    marginLeft: 'auto',
  },
  agreeWrap: {
    paddingTop: Var.pdH,
    marginTop: 10,
    borderStyle: 'solid',
    borderTopWidth: 1,
    borderColor: '#e4e5ed',
  },
  agreeItem: {
    marginBottom: 10,
  },
  iconArrowRight: {
    resizeMode: 'contain',
    width: 14,
    height: 7,
    transform: [{rotate: '-90deg'}],
  },

  // layout
  listWrap: {
    paddingTop: 14,
  },
  btnWrap: {
    paddingTop: 20,
  },
  item: {
    marginBottom: 16,
  },
  topTxtWrap: {
    paddingVertical: 10,
  },
  contWrap: {
    position: 'relative',
    backgroundColor: '#e8ecf6',
    padding: Var.pdH,
    marginTop: 0,
  },
  topWrap: {
    paddingHorizontal: Var.pdH,
    flexDirection: 'row',
  },
  noticeWrap: {
    padding: Var.pdH,
  },
  infoWrap: {
    marginLeft: -20,
    marginTop: -4,
    flexWrap: 'wrap',
    flexDirection: 'row',
  },
  bold: {
    fontFamily: Var.defaultFontBold,
    color: Var.blue,
    fontSize: 15,
  },
  isSelectedTxt: {
    color: Var.blue,
  },
  followBtnWrap: {
    flexDirection: 'row',
    paddingTop: 20,
    justifyContent: 'space-between',
  },
  detailBorderWrap: {
    paddingTop: 15,
    paddingBottom: 10,
    paddingHorizontal: Var.pdH,
    borderStyle: 'solid',
    borderTopWidth: 5,
    borderColor: '#eff4fe',
  },

  // icon
  iconScoreBig: {
    width: 48,
    height: 48,
    borderRadius: 100,
    backgroundColor: Var.red,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 18,
  },
  iconScoreTxtBig: {
    color: '#fff',
    fontSize: 42,
    lineHeight: 50,
    fontFamily: Var.defaultFontBold,
  },
  iconScore: {
    width: 24,
    height: 24,
    borderRadius: 100,
    backgroundColor: Var.red,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  iconScoreTxt: {
    color: '#fff',
    fontSize: 18,
    lineHeight: 20,
    fontFamily: Var.defaultFontBold,
  },
  iconEdit: {
    width: 21,
    height: 21,
    resizeMode: 'contain',
  },
  iconEditReview: {
    width: 11,
    height: 11,
    resizeMode: 'contain',
  },
  btnEditReview: {
    marginRight: 6,
  },
  iconDel: {
    width: 14,
    height: 14,
    resizeMode: 'contain',
    marginTop: 2,
    marginLeft: 10,
  },
  btnLineDel: {
    borderStyle: 'solid',
    borderWidth: 1,
    borderColor: '#42404d',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
    marginLeft: 'auto',
    borderRadius: 100,
    minWidth: 56,
    height: 24,
  },
  btnLineEdit: {
    borderColor: '#707070',
  },
  iconLineDel: {
    width: 8,
    height: 8,
    marginRight: 4,
  },
  btnDelTxt: {
    fontSize: 11,
  },
  iconCoupon: {
    width: 72,
    height: 34,
    resizeMode: 'contain',
  },
  iconCouponTxt: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: '100%',
    height: 36,
    textAlign: 'center',
    lineHeight: 36,
    fontSize: 12,
    letterSpacing: -0.55,
    color: '#707070',
  },
  btnCouponModal: {
    width: 100,
  },

  //feed
  feedWrap: {
    flexWrap: 'wrap',
    width: '105%',
    marginRight: '-5%',
    flexDirection: 'row',
    marginTop: 15,
  },
  iconFeed: {
    width: 15,
  },
  btnUpload: {
    width: 160,
  },
  commentTxt: {
    marginBottom: 30,
    lineHeight: 22,
  },
  iconQuestion: {
    width: 14,
    height: 14,
    marginLeft: 4,
    aspectRatio: 1 / 1,
    resizeMode: 'contain',
  },

  infoTxt: {
    fontSize: 15,
    marginLeft: 20,
    marginTop: 4,
  },
  infoTxtQuestion: {
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: -0.6,
    color: '#64636d',
    marginTop: -2,
  },
  modalItem: {
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: 10,
  },
  modalContTxt: {
    fontSize: 13,
    lineHeight: 16,
  },

  //feed new design
  // videoList:{
  //   paddingHorizontal:Var.pdH,
  //   gap:5,
  //   flexDirection: 'row',
  //   flexWrap:'wrap',
  // },
  // videoItem:{
  //   backgroundColor:'red',
  // },
  // videoThumb:{
  //   height:114,
  //   aspectRatio: 1 / 1,
  //   resizeMode:'cover',
  // },
  iconShareLink: {
    height: 15,
    aspectRatio: 1 / 1,
    resizeMode: 'contain',
    marginRight: 3,
  },
  btnShareLink: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 'auto',
  },
  btnVShareLinkText: {
    fontSize: 14,
    letterSpacing: 0,
    color: '#37363D',
  },
  btnVideoUpload: {
    marginTop: 13,
    paddingHorizontal: Var.pdH,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  btnVideoUploadText: {
    fontSize: 14,
    letterSpacing: 0,
    color: '#222133',
  },
  iconVideoUpload: {
    height: 15,
    aspectRatio: 1 / 1,
    resizeMode: 'contain',
    marginLeft: 8,
  },
  videoSecTit: {
    marginTop: 13,
    paddingTop: 22,
    marginHorizontal: Var.pdH,
    flexDirection: 'row',
    alignItems: 'center',
    borderTopColor: '#c9c9c9',
    borderTopWidth: 1,
  },
  iconVideoSecTit: {
    height: 15,
    aspectRatio: 1 / 1,
    resizeMode: 'contain',
    marginRight: 8,
  },
  videoSecTitText: {
    fontSize: 16.8,
    fontWeight: '600',
    letterSpacing: 0,
    color: '#222133',
  },
  shareVideo: {
    paddingHorizontal: Var.pdH,
  },
  shareVideoItem: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#d8d3d3',
    paddingVertical: 21,
  },
  shareVideoThumb: {
    height: 90,
    aspectRatio: 29 / 15,
    resizeMode: 'contain',
    marginRight: 24,
  },
  shareVideoInfo: {
    flex: 1,
  },
  shareVideoText: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 22,
    letterSpacing: 0,
    color: Var.black,
  },

  // score
  scoreWrap: {
    flexWrap: 'wrap',
    flexDirection: 'row',
    marginLeft: -12,
  },
  scoreItem: {
    flex: 1,
    minWidth: '30%',
    maxWidth: '30%',
    height: 120,
    backgroundColor: '#fff',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
    marginTop: 12,
  },
  iconScoreItem: {
    width: 25,
    height: 24,
    resizeMode: 'contain',
  },
  iconScoreItem2: {
    width: 27,
    height: 23,
    resizeMode: 'contain',
  },
  iconScoreItem3: {
    width: 22,
    height: 23,
    resizeMode: 'contain',
  },
  iconScoreItem4: {
    width: 26,
    height: 24,
    resizeMode: 'contain',
  },
  iconScoreItem5: {
    width: 26,
    height: 26,
    resizeMode: 'contain',
  },
  scoreTxt: {
    fontSize: 14,
    lineHeight: 18,
    letterSpacing: 0,
    color: '#2d2d2d',
    marginTop: 10,
  },
  scoreNum: {
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0,
    color: '#666',
    marginTop: 10,
  },
  topBtnWrap: {
    position: 'absolute',
    right: Var.pdH,
    top: Var.pdH,
    flexDirection: 'row',
  },
  iconQr: {
    width: 30,
    height: 30,
    resizeMode: 'contain',
    marginLeft: 20,
  },
  btnLineCopy: {
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
    width: 72,
    height: 36,
    borderStyle: 'solid',
    borderWidth: 1,
    borderColor: '#333',
    borderRadius: 12,
  },
  btnLineCopyTxt: {
    fontSize: 14,
    lineHeight: 16,
    letterSpacing: -0.6,
    color: '#000000',
  },
  imgQrCode: {
    width: 180,
    height: 180,
    resizeMode: 'contain',
    marginBottom: 20,
  },
  // wallet
  topTxt: {
    fontSize: 14,
    fontFamily: Var.defaultFontBold,
    lineHeight: 16,
    letterSpacing: -0.6,
    color: '#000000',
  },
  waflCnt: {
    marginTop: 12,
    fontSize: 24,
    fontFamily: Var.defaultFontBold,
    lineHeight: 26,
    letterSpacing: -1,
    color: Var.blue,
  },
  code: {
    marginTop: 12,
    fontSize: 12,
    fontFamily: Var.defaultFontLight,
    lineHeight: 14,
    letterSpacing: 0,
    color: '#b1b1b1',
  },
  listTop: {
    paddingLeft: Var.pdH,
    paddingRight: 8,
    paddingTop: Var.pdH,
    paddingBottom: 10,
    borderStyle: 'solid',
    borderBottomWidth: 1,
    borderColor: '#222133',
  },
  cntWrap: {
    paddingTop: Var.pdH,
    paddingBottom: 10,
    borderStyle: 'solid',
    borderBottomWidth: 1,
    borderColor: '#222133',
  },
  walletItem: {
    paddingHorizontal: Var.pdH,
    paddingVertical: 14,
    borderStyle: 'solid',
    borderBottomWidth: 1,
    borderColor: '#d8d3d3',
  },
  noticeTitle: {
    fontSize: 14,
    fontFamily: Var.defaultFontBold,
    lineHeight: 20,
    letterSpacing: -0.4,
    marginTop: 10,
  },
  noticeTxt: {
    fontFamily: Var.defaultFont,
    color: '#666',
    marginTop: 8,
  },
  walletTitleTxt: {
    fontSize: 15,
    fontFamily: Var.defaultFontBold,
    lineHeight: 20,
    letterSpacing: -1.4,
  },
  walletTitle: {
    fontSize: 15,
    fontFamily: Var.defaultFontBold,
    lineHeight: 20,
    letterSpacing: -1.4,
    flex: 1,
  },
  walletDate: {
    marginTop: 5,
    fontSize: 12,
    lineHeight: 18,
    letterSpacing: -0.55,
    color: '#888',
  },
  walletDateTxt: {
    fontSize: 12,
    lineHeight: 18,
    letterSpacing: -0.55,
    color: '#888',
  },
  walletTxt: {
    marginTop: 5,
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: -0.55,
  },
  walletTxt2: {
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: -0.55,
  },
  walletTabTxt: {
    paddingHorizontal: 10,
    fontSize: 15,
    fontFamily: Var.defaultFontBold,
    lineHeight: 18,
    letterSpacing: -0.7,
    color: '#b7b7b7',
  },
  noticeTit: {
    fontSize: 15,
    lineHeight: 18,
    letterSpacing: 0,
  },
  noticeTitItem: {
    marginLeft: 6,
  },

  //banner
  banner: {
    paddingHorizontal: 18,
    paddingBottom: 0,
    paddingTop: 15,
  },
  bannerImg: {
    resizeMode: 'cover',
    height: 120,
    // aspectRatio:58 / 20
  },
});

export default style;
