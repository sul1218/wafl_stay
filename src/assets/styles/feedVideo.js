import {StyleSheet} from 'react-native';
import {Var} from './var';

const Styles = StyleSheet.create({
  // feed video
  container: {
    // position: 'relative',
    width: '100%',
    // height: '100%',
  },
  bg: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: '100%',
    height: '100%',
    zIndex: 2,
    backgroundColor: '#222133',
    opacity: 0,
  },
  videoArea: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
  video: {
    width: '100%',
    height: '100%',
  },

  btnBackIcon: {
    resizeMode: 'contain',
    width: 22,
    height: 18,
  },

  //hotel info
  hotelAreaBackButton: {
    position: 'absolute',
    marginTop: 5,
    height: 30,
    left: Var.pdH,
    right: Var.pdH,
    zIndex: 3,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backIconView: {
    width: '12%',
    height: '100%',
    justifyContent: 'center',
  },

  hotelArea: {
    position: 'absolute',
    marginTop: 20,
    top: Var.pdH,
    left: Var.pdH,
    right: Var.pdH,
    zIndex: 3,
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  hotelThumb: {
    minWidth: 84,
    width: 84,
    maxWidth: 84,
    height: 84,
    borderRadius: 15,
  },
  hotelTextWrap: {
    marginLeft: 7.8,
    flex: 1,
    justifyContent: 'center',
  },
  hotelText: {
    color: '#fff',
  },
  hotelName: {
    fontSize: 16.8,
    fontFamily: Var.defaultFontBold,
    fontStyle: 'normal',
    lineHeight: 20,
    letterSpacing: -0.7,
  },
  hotelPrice: {
    fontSize: 14,
    fontWeight: 'normal',
    fontStyle: 'normal',
    lineHeight: 26,
    letterSpacing: -0.6,
  },
  hotelGradeWrap: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  hotelGrade: {
    fontSize: 12,
    fontWeight: 'normal',
    fontStyle: 'normal',
    lineHeight: 24,
    letterSpacing: -0.5,
  },
  iconRecent: {
    width: 12,
    height: 12,
    resizeMode: 'contain',
    marginRight: 3,
  },
  hotelBtnArea: {
    minWidth: 108,
    maxWidth: 108,
    marginLeft: 5,
    justifyContent: 'center',
    height: '100%',
  },
  hotelBtn: {
    height: 30,
    paddingVertical: 0,
    marginVertical: 5,
  },
  hotelBtnFont: {
    fontSize: 13,
    lineHeight: 14,
  },

  //feedinfo
  feedInfo: {
    position: 'absolute',
    bottom: 65,
    width: '80%',
    paddingHorizontal: Var.pdH,
    left: 0,
    right: Var.pdH,
    zIndex: 3,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  feedInfoText: {
    paddingRight: 30,
    width: 300,
  },
  title: {
    color: '#fff',
    fontSize: 16.8,
    lineHeight: 22.8,
    letterSpacing: 0,
    marginBottom: 4,
  },
  rowTag: {
    width: '100%',
    flexDirection: 'row',
  },
  tag: {
    color: '#fff',
    fontSize: 13,
    fontFamily: Var.defaultFontLight,
    lineHeight: 22,
    letterSpacing: 0,
  },
  profile: {
    width: 34,
  },

  //icon button
  IconBtnArea: {
    position: 'absolute',
    right: Var.pdH,
    bottom: 70,
    zIndex: 999,
    width: 34,
    alignItems: 'center',
  },
  IconBtn: {
    marginTop: 18,
  },
  iconBtnText: {
    color: '#fff',
    fontSize: 14,
    textAlign: 'center',
  },
  iconReview: {
    height: 23,
    resizeMode: 'contain',
  },
  iconShare: {
    height: 27,
    resizeMode: 'contain',
  },
  iconFollow: {
    height: 26.4,
    resizeMode: 'contain',
  },
  iconDown: {
    height: 28.2,
    resizeMode: 'contain',
  },
  iconprofile: {
    width: 40,
    height: 40,
    borderRadius: 100 / 2,
    borderWidth: 3,
    resizeMode: 'contain',
  },

  //video control
  control: {
    position: 'absolute',
    bottom: 55,
    zIndex: 3,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Var.pdH,
    flex: 1,
  },
  controlBtn: {
    maxWidth: 30,
    minWidth: 30,
  },
  iconStop: {
    height: 24,
    width: 24,
    resizeMode: 'contain',
  },
  controlBar: {
    width: '100%',
    height: 3,
    // backgroundColor: 'rgba(255,255,255,.3)',
    marginLeft: 5,
    marginRight: 5,
    flex: 1,
    position: 'relative',
  },
  controlBarOn: {
    position: 'absolute',
    backgroundColor: Var.blue,
    height: 3,
  },

  //review write
  reviewNotice: {
    fontSize: 13.2,
    lineHeight: 18,
    letterSpacing: 0,
    color: '#666666',
    marginBottom: 12,
  },
  reviewWrite: {
    flexDirection: 'row',
    height: 60,
    maxHeight: 60,
    borderRadius: 20,
    backgroundColor: '#f1f1f1',
    paddingHorizontal: Var.pdH,
    alignItems: 'center',
    width: '100%',
    marginBottom: 18,
  },
  reviewWriteInput: {
    flex: 1,
    color: '#222',
  },
  reviewWriteBtn: {
    width: 30,
    height: 30,
    borderRadius: 100,
    padding: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconReviewWrite: {
    width: 15,
    height: 15,
    marginRight: 0,
  },
  //review
  review: {
    flexDirection: 'row',
    marginBottom: 22,
    flexWrap: 'wrap',
    alignItems: 'flex-start',
  },
  reviewProfile: {
    width: 54,
  },
  reviewWrap: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginLeft: 9,
  },
  reviewId: {
    fontSize: 14.4,
    fontFamily: Var.defaultFontMedium,
    lineHeight: 18,
    letterSpacing: 0,
    color: '#222133',
    marginRight: 10.8,
  },
  reviewDate: {
    fontSize: 12,
    lineHeight: 18,
    letterSpacing: 0,
    color: '#999999',
  },
  reviewBtn: {
    marginLeft: 10.2,
  },
  reviewBtnText: {
    fontSize: 12,
    lineHeight: 18,
    letterSpacing: 0,
    color: '#999999',
  },
  btnMoreMenu: {},
  IconMoreMenu: {
    resizeMode: 'contain',
    height: 13.8,
    width: 3,
  },
  comment: {
    width: '100%',
    fontSize: 16.8,
    fontFamily: Var.defaultFontBold,
    lineHeight: 18,
    letterSpacing: 0,
    marginTop: 9,
  },
  //re review
  rereview: {
    marginLeft: 43,
  },
  rereProfile: {
    width: 36,
  },
  //review menu
  reviewMenuContainer: {
    width: '100%',
  },
  reviewMenu: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  reviewMenuBtn: {
    marginHorizontal: 24,
    alignItems: 'center',
  },
  reviewMenuIcon: {
    borderRadius: 100,
    backgroundColor: '#F1F1F1',
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 3,
  },
  iconEdit: {
    resizeMode: 'contain',
    width: 24,
    height: 15,
  },
  icondel: {
    resizeMode: 'contain',
    width: 17.4,
    height: 17.4,
  },
  iconReport: {
    resizeMode: 'contain',
    width: 18,
    height: 16.2,
  },
  //report form
  inputBox: {
    marginBottom: 19.8,
  },
  reportFormWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  reportId: {
    color: Var.blue,
    fontFamily: Var.defaultFontBold,
  },
  roportLabel: {
    width: 70.8,
    minWidth: 70.8,
    marginRight: 12,
    marginLeft: 0,
    paddingLeft: 0,
  },
  reportDrop: {
    height: 48,
    backgroundColor: '#f1f1f1',
    borderRadius: 14,
    flex: 1,
  },

  //share
  shareContainer: {
    width: '100%',
  },
  shareBtn: {
    flexDirection: 'row',
    marginTop: 10.2,
  },
  shareKakao: {
    width: 42,
    height: 42,
    resizeMode: 'contain',
  },
  shareText: {
    fontSize: 16.8,
    fontFamily: Var.defaultFontMedium,
    lineHeight: 33,
    marginLeft: 10,
  },
  shareLinkIcon: {
    borderRadius: 100,
    backgroundColor: Var.blue,
    width: 42,
    height: 42,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconLink: {
    width: 19.2,
    height: 25.8,
    resizeMode: 'contain',
  },

  //share link finish
  linkOk: {
    position: 'absolute',
    backgroundColor: 'rgba(44, 64, 255, 0.9)',
    width: '100%',
    borderTopRightRadius: 30,
    borderTopLeftRadius: 30,
    paddingVertical: 20,
    zIndex: 9,
    bottom: 0,
  },
  linkOkText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16.6,
    fontFamily: Var.defaultFontBold,
  },

  //more hotel
  Hotelitem: {
    marginTop: 10,
  },

  //feed upload
  selectHotel: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  selectHotelIcon: {
    width: 15,
    height: 18,
    resizeMode: 'contain',
    marginRight: 6,
  },
  selectHotelName: {
    fontSize: 16.8,
    fontFamily: Var.defaultFontBold,
    lineHeight: 20.4,
    letterSpacing: -0.7,
    marginRight: 12,
  },
  iconFileDelIcon: {
    resizeMode: 'contain',
    width: 7.8,
    height: 7.8,
  },
  selectHotelAddress: {
    fontSize: 14.4,
    lineHeight: 20.4,
    color: '#666666',
    marginLeft: 21,
    marginTop: 6,
  },

  selectFile: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  fileName: {
    fontSize: 16.8,
    fontFamily: Var.defaultFontBold,
    lineHeight: 20.4,
    letterSpacing: -0.7,
    marginRight: 12,
  },

  UploadBottom: {
    marginTop: 48,
  },

  //my visit hotel
  visitHotel: {
    paddingVertical: 19.2,
    borderBottomWidth: 1,
    borderBottomStyle: 'solid',
    borderBottomColor: '#ebe5e5',
  },
  visitHotelIcon: {
    resizeMode: 'contain',
    width: 15.24,
    height: 18.42,
  },
  visitHotelWrap: {
    flexDirection: 'row',
  },
  visitHotelName: {
    marginLeft: 6,
    fontSize: 16.8,
    fontFamily: Var.defaultFontBold,
    lineHeight: 20.4,
    letterSpacing: -0.7,
  },
  visitHotelAdderss: {
    marginTop: 6,
    fontSize: 14.4,
    lineHeight: 20.4,
    letterSpacing: 0,
    color: '#666666',
    marginLeft: 21.24,
  },
});

export default Styles;
