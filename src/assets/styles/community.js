import { StyleSheet } from 'react-native';
import {Var} from './var';//스타일용변수

const Styles = StyleSheet.create({
  // list
  tab: {
    marginTop: 0
  },
  listWrap: {
    paddingTop: 24
  },
  //event, magazine
  item: {
    marginBottom: 24,
    position: 'relative'
  },
  imgBox: {
    position: 'relative',
    overflow: 'hidden'
  },
  bgFinish: {
    borderRadius: 12,
    height: '100%'
  },
  bgFinishTxt: {
    fontSize: 17,
    fontFamily: Var.defaultFontBold,
    color: '#fff'
  },
  noticeItem: {
    paddingVertical: 12,
    paddingHorizontal: Var.pdH,
    borderStyle: "solid",
    borderTopWidth: 1,
    borderColor: "#d8d3d3"
  },
  topWrap: {
    paddingTop: 24,
    paddingBottom: 18,
    paddingHorizontal: Var.pdH,
    borderStyle: "solid",
    borderBottomWidth: 1,
    borderColor: "#d8d3d3"
  },
  packageTopWrap: {
    paddingTop: 24,
    paddingBottom: 18,
    paddingHorizontal: Var.pdH,
    backgroundColor: '#eff4fe'
  },
  priceWrap: {
    paddingVertical: 10,
  },
  imgWrap: {
    width: '100%',
  },
  textWrap: {
    marginTop: 8,
  },
  topTitle: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  titWrap: {
    flexDirection: 'row',
  },
  contWrap: {
    paddingTop: 24,
    paddingBottom: 18,
    paddingHorizontal: Var.pdH,
  },
  detailTxt: {
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 10,
  },

  // special, golf travel
  itemWrap: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'nowrap',
  },
  flexStart: {
    justifyContent: 'flex-start',
  },  
  itemBox: {
    flex: 1,
    marginLeft: 10
  },
  title: {
    fontSize: 15,
    fontFamily: Var.defaultFontBold,
    lineHeight: 19,
    letterSpacing: -0.7,
  },
  itemTit: {
    marginBottom: 12,
  },
  date: {
    marginTop: 5,
    fontSize: 12,
    letterSpacing: -0.55,
    color: "#888"
  },
  txt: {
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: -0.55,
    marginTop: 10,
    marginBottom: 10,
  },
  price: {
    fontSize: 13,
    fontFamily: Var.defaultFontBold,
    lineHeight: 13,
    letterSpacing: 0,
    textAlign: "right",
    marginTop:'auto'
  },
  payList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: -12,
    marginLeft: -14,
    marginBottom: 0,
  },
  //image
  imgEventBanner: {
    borderRadius: 12,
    aspectRatio: 7/3.2,
    resizeMode:'contain',
  },
  imgThumbCommunity: {
    aspectRatio: 3/5,
    resizeMode:'contain'
  },
  infoThumbnail: {
    width: 140,
    height: 140,
    aspectRatio: 1/1,
    resizeMode: 'contain',
    borderRadius: 15,
  },
  iconBtnShare: {
    marginLeft: 'auto',
    width: 28,
    height: 28,
    resizeMode: 'contain',
    paddingLeft: 10
  },
  icoBlue: {
    minWidth: 35,
    marginRight: 5,
    height: 18,
    borderRadius: 18,
    backgroundColor: "#fff",
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: Var.blue,
    alignItems: 'center'
  },
  icoBlueTxt: {
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: -0.55,
    color: Var.blue
  },
  imgGalleryWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'scroll',
    marginBottom: 20,
    marginTop: 10,
    width: '100%'
  },
  imgGallery: {
    width: 280,
    height: 140,
    resizeMode: 'contain',
    marginRight: 10,
  },
  detailTitle: {
    marginTop: 5,
    fontWeight: 'bold',
    fontSize: 16,
  },
  packageTextWrap: {
    marginTop: 14,
  },
  tagWrap: {
    position: 'absolute',
    left: 0,
    bottom: 10,
    width: '100%',
    justifyContent: 'center',
    flexDirection: 'row'
  },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 50,
    maxWidth: '80%',
    width: 'auto',
    backgroundColor: '#fff',
    borderRadius: 30
  },
  tagTxt: {
    fontSize: 13,
  }
});


export default Styles;