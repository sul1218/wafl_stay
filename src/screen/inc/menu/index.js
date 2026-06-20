import React from 'react';
import {View, SafeAreaView, ScrollView} from 'react-native';
import layoutStyles from '../../../assets/styles/layout'; //css
import menuStyles from '../../../assets/styles/menu'; //css
import MenuHeader from './components/header';
import WaffleCategory from './components/waffleCategory';
import WaffleStayNews from './components/waffleStayNews';
import MyActivities from './components/myActivities';

const Menu = () => {
  return (
    <SafeAreaView style={layoutStyles.container}>
      {/*상단*/}
      <MenuHeader />
      <ScrollView>
        {/*카테고리*/}
        <WaffleCategory />
        {/*메뉴*/}
        <View style={menuStyles.menu}>
          <WaffleStayNews />
          <MyActivities />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Menu;
