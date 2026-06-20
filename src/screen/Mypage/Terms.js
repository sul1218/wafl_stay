import React, {useState} from 'react';
import { View, SafeAreaView, ScrollView,StatusBar, Platform} from "react-native";
import {useTranslation} from 'react-i18next';
import layoutStyles from '../../assets/styles/layout';
import Header from '../../components/Inc/HeaderComponent';
import TermsComponent from '../../components/Inc/Terms';

const Terms = ({ navigation, route }) => {
  const {t, i18n} = useTranslation();

  if(Platform.OS === 'android'){
    StatusBar.setBackgroundColor("#000");
    // StatusBar.setTranslucent(false);
    StatusBar.setBarStyle("light-content");
  }

  return (
    <SafeAreaView style={[layoutStyles.container, layoutStyles.containerBlack]}>
      <StatusBar translucent={false} backgroundColor={"#000"} barStyle={"light-content"}/>
      <View style={layoutStyles.container}>
        <Header title={t('common:termsOfUse')} />
        <ScrollView>
          <View style={layoutStyles.pageBottom}>
            <View style={[layoutStyles.paddingWrap]}>
              <TermsComponent />
            </View>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};
export default Terms;