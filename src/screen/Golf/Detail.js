import React from 'react';
import {View, SafeAreaView, ScrollView, Alert, StatusBar, Platform} from 'react-native';
import {useTranslation} from 'react-i18next';

import layoutStyles from '../../assets/styles/layout';
import communityStyles from '../../assets/styles/community';
import buttonStyles from '../../assets/styles/button';

import Header from '../../components/Inc/HeaderComponent'; //hearder
import Text from '../../components/Inc/TextComponent'; //font
import commonStyles from '../../assets/styles/common';
import ButtonComponent from '../../components/Inc/ButtonComponent'; //button component
import {useSelector} from 'react-redux';
import FastImage from 'react-native-fast-image';

const GolfDetail = ({navigation, route}) => {
  const {t, i18n} = useTranslation();
  const {loginUser} = useSelector(state => state.user);

  if(Platform.OS === 'android'){
    StatusBar.setBackgroundColor("#000");
    // StatusBar.setTranslucent(false);
    StatusBar.setBarStyle("light-content");
  }

  return (
    <SafeAreaView style={[layoutStyles.container, layoutStyles.containerBlack]}>
      <StatusBar translucent={false} backgroundColor={"#000"} barStyle={"light-content"}/>
      <View style={layoutStyles.container}>
        <Header title={t('common:golfTrip')} />
        <ScrollView>
          <View>
            <View style={communityStyles.topWrap}>
              <View style={communityStyles.topTitle}>
                <Text style={[communityStyles.title, layoutStyles.flex1]}>
                  롯데스카이힐 부여cc 1박2일 골프패키지
                </Text>
              </View>
              <Text style={communityStyles.date}>2023.03.01 ~ 2023.05.01</Text>
              <Text style={communityStyles.txt}>
                제주도의 넓은 평원에서 라운딩을 즐겨보세요. 시원한 바람을 맞으며
                라운딩 하는 기분을 만끽해보세요
              </Text>
              <Text style={communityStyles.price}>
                626,970{t('common:currency')}
              </Text>
            </View>
            <View style={communityStyles.imgWrap}>
              <FastImage
                source={require('../../assets/img/img_magazine.png')}
                style={[commonStyles.imgResize, {aspectRatio: 1.75}]}
              />
            </View>
          </View>
        </ScrollView>
        <ButtonComponent
          title={t('common:makePayment')}
          onPress={() => {
            loginUser?.accessToken
              ? navigation.navigate('Pay')
              // ? navigation.navigate('PayOk') Finish pay
              : Alert.alert(t('common:pleaseLoginFirst'));
          }}
          style={[buttonStyles.bgBlue, buttonStyles.btnBdrNone]}
          textType={[buttonStyles.fontWhite]}
        />
      </View>
    </SafeAreaView>
  );
};

export default GolfDetail;
