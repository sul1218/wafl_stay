import {StyleSheet} from 'react-native';
import {Var} from './var'; //스타일용변수

const Styles = StyleSheet.create({
  titleWrap: {
    paddingVertical: 12,
    borderStyle: 'solid',
    borderBottomWidth: 1,
    borderColor: '#ebe5e5',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 15,
    lineHeight: 16,
    letterSpacing: 0,
    color: '#222133',
  },
  toggleContent: {
    paddingTop: 12,
    paddingBottom: 30,
    flexWrap: 'wrap',
    alignItems: 'flex-start',
    flexDirection: 'row',
  },
  btnToggle: {
    right: 10,
    top: 0,
    width: 12,
    height: 12,
    borderStyle: 'solid',
    borderBottomWidth: 2,
    borderLeftWidth: 2,
    borderColor: '#222133',
    transform: [{rotate: '-45deg'}],
  },
  isActive: {
    top: 4,
    transform: [{rotate: '135deg'}],
  },
  pageBottom: {
    marginBottom: 30,
    // flex: 1,
  },
  btnOption: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: 'auto',
    height: 36,
    marginRight: 5,
    marginBottom: 5,
    paddingHorizontal: 10,
    borderRadius: 14,
    backgroundColor: '#fff',
    borderStyle: 'solid',
    borderWidth: 1,
  },
  isSelected: {
    height: 36,
    borderRadius: 14,
    backgroundColor: Var.blue,
    borderWidth: 0,
  },
  isSelectedTxt: {
    color: '#fff',
  },
  roomTit: {
    marginBottom: 14,
    color: Var.blue,
    fontSize: 16,
    fontFamily: Var.defaultFontBold,
    lineHeight: 18,
    letterSpacing: 0,
  },
  roomDropWrap: {
    width: '50%',
    marginBottom: 10,
    alignItems: 'center',
  },
  roomDrop: {
    width: 100,
    height: 40,
    backgroundColor: '#f1f1f1',
  },
  countryDrop: {
    width: '100%',
    height: 40,
    backgroundColor: '#f1f1f1',
    marginBottom: 8,
  },
  btnRoomDel: {
    position: 'absolute',
    right: Var.pdH,
    top: 5,
  },
  btnRoomDelTxt: {
    fontSize: 12,
    lineHeight: 14,
    letterSpacing: 0,
    color: '#666666',
  },
  itemWrap: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingVertical: 10,
  },
  itemTit: {
    marginRight: 7,
    fontSize: 16,
    lineHeight: 18,
    letterSpacing: 0,
  },
  countWrap: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  countTxt: {
    minWidth: 35,
    paddingHorizontal: 5,
    fontSize: 18,
    fontFamily: Var.defaultFontBold,
    lineHeight: 20,
    letterSpacing: -1,
    textAlign: 'center'
  },
  btnCount: {
    width: 32,
    borderRadius: 30,
    backgroundColor: '#fff',
    borderWidth: 2,

    alignItems: 'center',
  },
  btnCountTxt: {
    fontSize: 25,
    fontFamily: Var.defaultFontBold,
    lineHeight: 28,
    letterSpacing: 0,
  },
  iconStar: {
    width: 13,
    marginRight: 4,
    resizeMode: 'contain',
  },
  iconMap: {
    width: 16,
    height: 18,
    resizeMode: 'contain',
    marginRight: 4,
  },
  mapTxt: {
    fontSize: 14,
    lineHeight: 18,
    letterSpacing: 0,
    color: '#333',
  },
  searchRender: {
    width: '100%',
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderRadius: 0,
    borderColor: 'white',
  },
  searchRenderMain: {
    width: '100%',
    borderRadius: 0,
  },
  searchRenderTextMain: {paddingLeft: 15},
  searchRenderText: {paddingLeft: 15},
});

export default Styles;
