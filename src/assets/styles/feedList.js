import { StyleSheet } from 'react-native';
import { Var } from './var';

const Styles = StyleSheet.create({
  // feed list
  TopNotice:{
    paddingHorizontal:Var.pdH,
    // marginHorizontal:Var.pdH,
    paddingBottom:15,
    fontSize: 16.8,
    fontFamily:Var.defaultFontBold,
    lineHeight: 24,
    letterSpacing: 0,
    marginTop:18.6,
    color: '#fff',
  },
  searchArea:{
    marginHorizontal:Var.pdH,
    flexDirection:'row',
    height: 48,
    borderRadius: 50,
    backgroundColor: "#ffffff",
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: "#64636d",
    paddingHorizontal:22, 
    justifyContent:'space-between',
    alignItems:'center',
  },
  searchAreaMT10:{
    marginHorizontal:Var.pdH,
    flexDirection:'row',
    height: 48,
    borderRadius: 50,
    backgroundColor: "#ffffff",
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: "#64636d",
    paddingHorizontal:22, 
    justifyContent:'space-between',
    alignItems:'center',
    marginTop: 10
  },
  iconSerch:{
    resizeMode:'contain',
    height:21,
    aspectRatio:1/1,
  },
  tagArea:{
    marginTop:15,
    paddingBottom:25,
    paddingHorizontal:Var.pdH,
    borderBottomWidth:1,
    borderStyle: "solid",
    borderColor: "#ebe5e5",
    flexDirection:'row',
    flexWrap:'wrap',
  },
  tag:{
    marginLeft:24,
  },
  tagText:{
    fontSize: 14,
    fontWeight: "normal",
    fontStyle: "normal",
    lineHeight: 17,
    letterSpacing: 0,
    color: "#fff"  
  },

  listTop:{
    flexDirection:'row',
    marginTop:19,
    justifyContent:'space-between',
    alignItems:'center',
  },
  listCount:{
    marginBottom:0,
    padding:0,
  },
  listCountText:{
    color: '#fff',
  },
  listTopDrop:{
    width:125,
    height:48,
    alignSelf:'center',
  },
  dropdown:{
    backgroundColor: "#f1f1f1",
    borderRadius: 100,
  },
  dropdownStyle:{
    borderRadius:12,
  },

  //list
  feedWrap:{
    flexWrap:'wrap',
    width:'105%',
    marginRight:'-5%',
    flexDirection:'row',
    marginTop:15,
  },

  //feed upload button
  btnFeedUpWrap:{
    position:'absolute',
    right:Var.pdH + 4,
    zIndex:2,
    bottom:87,
  },
  btnFeedUp:{
    height:64,
    width:64,
    flexDirection:'column',
    borderRadius:100,
    padding:0,
  },
  btnFeedUpIcon:{
    width:18,
    height:18,
    marginRight:0,
    marginTop:7.5,
  },
  btnFeedUpText:{
    fontSize:12,
    lineHeight:12,
    marginTop:7,
    display:'flex',
    flex:1,
  },
});


export default Styles;