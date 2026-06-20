import {CommonActions} from '@react-navigation/native';

let _navigator;
function setTopLevelNavigator(navigatorRef) {
  _navigator = navigatorRef;
}
function navigate(routeName) {
  _navigator.dispatch(
    CommonActions.navigate({
      name: routeName,
    }),
  );
}

function navigateParams(routeName, params) {
  _navigator.dispatch(
    CommonActions.navigate({
      name: routeName,
      params: params,
    }),
  );
}

function resetNavigate(routeName, params) {
  _navigator.dispatch(
    CommonActions.reset({
      index: 0,
      routes: [{name: routeName, params}],
    }),
  );
}

function replace(routeName, params) {
  _navigator.dispatch(
    CommonActions.reset({
      index: 1,
      routes: [{name: 'DrawerNavigation'}, {name: routeName, params}],
    }),
  );
}

function goBack() {
  _navigator.dispatch(CommonActions.goBack());
}
export default {
  navigate,
  navigateParams,
  goBack,
  setTopLevelNavigator,
  replace,
  resetNavigate,
};
