import {StyleSheet} from 'react-native';
import {Var} from './var'; //스타일용변수

const Styles = StyleSheet.create({
  pgTitle: {
    fontSize: 24,
    fontFamily: Var.defaultFontMedium,
    fontStyle: 'normal',
    lineHeight: 40,
    letterSpacing: 0,
    textAlign: 'left',
    color: '#ffffff',
    paddingHorizontal: Var.pdH,
    paddingVertical: 14,
  },
  tabWrap: {
    marginHorizontal: Var.pdH,
    flexDirection: 'row',
    overflow: 'scroll',
    marginBottom: 18,
  },
  tab: {
    width: 'auto',
    alignSelf: 'flex-start',
    opacity: 0.5,
    marginRight: 5,
  },
  tabActive: {
    opacity: 1,
  },
  slideWrap: {},
  slideItem: {
    position: 'relative',

    aspectRatio: 53 / 61,
    borderRadius: 10,
    overflow: 'hidden',
  },
  slideInfo: {
    position: 'absolute',
    bottom: 22,
    left: Var.pdH,
    zIndex: 5,
  },
  slideTit: {
    fontSize: 16,
    fontWeight: 'normal',
    fontStyle: 'normal',
    letterSpacing: -0.7,
    textAlign: 'left',
    color: '#ffffff',
    marginBottom: 5,
  },
  tagWrap: {
    textAlign: 'left',
    flexDirection: 'row',
  },
  tag: {
    fontSize: 14,
    letterSpacing: 0,
    color: '#ffffff',
    marginRight: 5,
  },

  //Detial
  topImg: {
    position: 'relative',
    width: '100%',
    aspectRatio: 1 / 1,
    marginVertical: 10,
  },
  detail: {
    paddingHorizontal: Var.pdH,
    paddingVertical: 13,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0,
    textAlign: 'left',
    color: '#ffffff',
    backgroundColor: Var.black,
  },
  container: {
    backgroundColor: '#fff',
    paddingHorizontal: Var.pdH,
    paddingBottom: 40,
  },
  secTit: {
    fontSize: 15,
    fontFamily: Var.defaultFontMedium,
    fontStyle: 'normal',
    lineHeight: 22,
    letterSpacing: -0.7,
    textAlign: 'left',
    color: '#222133',
    paddingTop: 24,
    paddingBottom: 12,
  },
  detailGalleryItem: {
    borderRadius: 10,
    marginRight: 5,
    width: 160,
    aspectRatio: 1 / 1,
  },
  //주변 추천 호텔
  hotelItem: {
    position: 'relative',
    flexDirection: 'row',
    marginBottom: 18,
  },
  thumb: {
    width: 84,
    height: 84,
    marginBottom: 0,
    padding: 0,
  },
  thumbImg: {
    borderRadius: 10,
  },
  btnLike: {
    right: 5,
    top: 5,
  },
  hotelInfo: {
    position: 'relative',
    marginLeft: 8,
    flex: 1,
  },
  starWrap: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    fontStyle: 'normal',
    letterSpacing: -0.7,
    textAlign: 'left',
    color: '#222133',
    marginBottom: 10,
  },
  price: {
    fontSize: 13,
    fontWeight: 'normal',
    fontStyle: 'normal',
    letterSpacing: -0.6,
    textAlign: 'left',
    color: '#222133',
  },
  btnDetail: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    marginLeft: 'auto',
    height: 24,
    borderRadius: 12,
    backgroundColor: Var.blue,
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  btnDetailTxt: {
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: -0.5,
    color: '#fff',
  },
  priceHotel: {
    fontSize: 15,
    fontWeight: 'bold',
    letterSpacing: -0.6,
    textAlign: 'left',
    color: '#222133',
  },
  imgGalleryWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'scroll',
    marginBottom: 20,
    marginTop: 20,
    width: '100%',
  },
  starTxt: {
    fontSize: 12,
    marginLeft: 5,
  },
});

export default Styles;
