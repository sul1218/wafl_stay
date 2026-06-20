import React from 'react';
import {View, SafeAreaView, ScrollView, TouchableOpacity, StatusBar, Platform} from 'react-native';
import {useTranslation} from 'react-i18next';
//styles
import layoutStyles from '../../assets/styles/layout';
import buttonStyles from '../../assets/styles/button';
import travelStyles from '../../assets/styles/travel';
//component
import Header from '../../components/Inc/HeaderComponent'; //hearder
import Text from '../../components/Inc/TextComponent'; //font
import ButtonComponent from '../../components/Inc/ButtonComponent'; //button component
import FullImg, { FastImages } from '../../components/Inc/fullImgComponent';
import { assets } from '../../../react-native.config';

const OverseasList = ({navigation, route}) => {
  const {t, i18n} = useTranslation();

  if(Platform.OS === 'android'){
    StatusBar.setBackgroundColor("#000");
    // StatusBar.setTranslucent(false);
    StatusBar.setBarStyle("light-content");
  }

  return (
    <SafeAreaView style={[layoutStyles.container, layoutStyles.containerBlack]}>
      <StatusBar translucent={false} backgroundColor={"#000"} barStyle={"light-content"}/>
      <View style={layoutStyles.containerBlack}>
        <Header title={t('common:overseasTravel')} />
        <ScrollView>
          <Text style={travelStyles.pgTitle}>해외여행 스테이 장소!</Text>
          <ScrollView 
            horizontal = {true}
            style={travelStyles.tabWrap} 
          >
            <ButtonComponent 
              title="전체"
              style={[buttonStyles.bgBlue, buttonStyles.btnSm, travelStyles.tab, travelStyles.tabActive]}
              textType={[buttonStyles.fontWhite, buttonStyles.font13]}
            />
            <ButtonComponent 
              title="#연인"
              style={[buttonStyles.lineGray, buttonStyles.btnSm, travelStyles.tab]}
              textType={[buttonStyles.fontWhite, buttonStyles.font13]}
            />
            <ButtonComponent 
              title="#가족여행"
              style={[buttonStyles.lineGray, buttonStyles.btnSm, travelStyles.tab]}
              textType={[buttonStyles.fontWhite, buttonStyles.font13]}
            />
            <ButtonComponent 
              title="#호캉스"
              style={[buttonStyles.lineGray, buttonStyles.btnSm, travelStyles.tab]}
              textType={[buttonStyles.fontWhite, buttonStyles.font13]}
            />
            <ButtonComponent 
              title="#연인"
              style={[buttonStyles.lineGray, buttonStyles.btnSm, travelStyles.tab]}
              textType={[buttonStyles.fontWhite, buttonStyles.font13]}
            />
            <ButtonComponent 
              title="#연인"
              style={[buttonStyles.lineGray, buttonStyles.btnSm, travelStyles.tab]}
              textType={[buttonStyles.fontWhite, buttonStyles.font13]}
            />
          </ScrollView>
          <ScrollView 
            horizontal = {true}
            style={travelStyles.slideWrap} 
          >
            <TouchableOpacity style={travelStyles.slideItem}>
              <View style="slideInfo">
                <Text style={travelStyles.slideTit}>일본은 지금 연분홍빛 벚꽃의 향연</Text>
                <View style={travelStyles.tagWrap}>
                  <Text style={travelStyles.tag}></Text>
                </View>
              </View>
              <FullImg source={require('../../assets/img/img_travel.jpg')}/>
            </TouchableOpacity>
            <TouchableOpacity style={travelStyles.slideItem}>
              <View style={travelStyles.slideInfo}>
                <Text style={travelStyles.slideTit}>일본은 지금 연분홍빛 벚꽃의 향연</Text>
                <View style={travelStyles.tagWrap}>
                  <Text style={travelStyles.tag}></Text>
                </View>
              </View>
              <FullImg source={require('../../assets/img/img_travel.jpg')}/>
            </TouchableOpacity>
          </ScrollView>
        </ScrollView>
        <ButtonComponent
          title="가까운 호텔 확인하기"
          style={[buttonStyles.bgBlue, buttonStyles.btnBdrNone]}
          textType={[buttonStyles.fontWhite]}
        />
      </View>
    </SafeAreaView>
  );
};

export default OverseasList;
