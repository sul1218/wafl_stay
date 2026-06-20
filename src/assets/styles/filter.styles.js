import {StyleSheet} from 'react-native';
import {Var} from './var'; //스타일용변수

export const styles = StyleSheet.create({
  Container: {
    width: '100%',
    left: 15,
  },
  header: {
    width: '100%',
    borderColor: '#A9A9A9',
    flexDirection: 'row',
    alignItems: 'center',
    borderTopStartRadius: 10,
    borderTopEndRadius: 10,
    elevation: 2,
    height: 50,
  },
  iconsStyles: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerleft: {
    width: '80%',
    alignItems: 'center',
  },
  headerText: {
    fontSize: 19,
    fontFamily: Var.defaultFontBold,
    color: Var.black,
  },
  renderSectionHeaderText: {
    fontSize: 15,
    fontFamily: Var.defaultFontBold,
    color: Var.black,
  },
  mainContainer: {
    width: '100%',
    flexDirection: 'row',
    margin: 3,
    height: 30,
    marginLeft: 10,
  },
  checkBoxContainer: {
    width: '12%',
    alignItems: 'center',
    justifyContent: 'center',
    left: 10,
  },
  itemContainer: {
    width: '60%',
    flexDirection: 'row',
  },
  textItem: {
    fontSize: 15,
    fontFamily: Var.defaultFont,
    color: Var.black,
  },
  buttonItem: {
    width: '100%',
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'blue',
  },
  buttonText: {
    fontSize: 19,
    fontFamily: Var.defaultFont,
    color: '#fff',
  },
});
