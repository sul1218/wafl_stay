import { StyleSheet } from 'react-native';
import {Var} from './var';//스타일용변수

const commonStyles = StyleSheet.create({
  //footer 
  footerLogo: {
    marginBottom: 20,
  },
  imgFooterLogo: {
    width: 114,
    //aspectRatio:291/68,
    height: 28,
    //overflow:'visible',
    resizeMode: 'contain'
  },
  footerBox: {
    marginTop: 15,
  },
  flexRow: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center'
  },
  footerTxtLink: {
    paddingHorizontal: 12,
    fontSize: 13,
    lineHeight: 16,
    letterSpacing: 0,
    color: "#c9c9c9"
  },
  footerTxt: {
    fontSize: 13,
    fontWeight: "300",
    lineHeight: 22,
    letterSpacing: 0,
    color: "#515151",
    marginRight: 10
  },
  bar: {
    width: 1,
    height: 12,
    backgroundColor: '#c9c9c9'
  },
  dot: {
    width: 3,
    height: 3,
    backgroundColor: '#222133',
    borderRadius: 3,
    marginRight: 6,
    marginTop: 8,
  },
  pdL0: {
    paddingLeft: 0,
  },
  
  profile:{
    borderRadius:100,
    aspectRatio:1/1,
  },

  imgResize:{
    maxWidth:'100%',
    resizeMode:'contain',
    flex:1,
    height:null,
  },
  pushNum:{
    width: 21,
    height: 21,
    backgroundColor: Var.red,
    borderRadius:100,
    marginLeft:3,
    overflow: 'hidden'
  },
  pushNumTxt: {
    fontSize: 14.4,
    lineHeight: 21,
    fontFamily: Var.defaultFontBold,
    letterSpacing: 0,
    color: "#fff",
    textAlign:'center',
  },
  
});


export default commonStyles;