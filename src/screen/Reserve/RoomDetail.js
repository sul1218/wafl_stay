import React, {useState} from 'react';
import {View, SafeAreaView, FlatList, Platform} from 'react-native';
import layoutStyles from '../../assets/styles/layout';
import buttonStyles from '../../assets/styles/button';
import reserveStyles from '../../assets/styles/reserve';
import reserveDtStyles from '../../assets/styles/reserveDetail';
import Text from '../../components/Inc/TextComponent';
import Header from '../../components/Inc/HeaderComponent';
import FullImg from '../../components/Inc/fullImgComponent'; //thumnail
import ButtonComponent from '../../components/Inc/ButtonComponent';
import InfoCompoent from './_FacilitiesInfo';
import {useTranslation} from 'react-i18next';
import FastImage from 'react-native-fast-image';

const RoomDetail = ({navigation, route}) => {
  const roomInfo = route?.params;
  const {t} = useTranslation();

  const renderComponent = () => {
    return (
      <View style={layoutStyles.pageBottom}>
        <View style={[layoutStyles.centerPadding]}>
          <View style={{marginTop: 15}}>
            <FullImg
              style={reserveStyles.imgRoomDetail}
              source={{uri: roomInfo?.room_images[0]}}
            />
          </View>
          <View style={[reserveStyles.roomDetailBox, {marginTop: 10}]}>
            <View style={reserveStyles.roomDetailWrap}>
              <FastImage
                source={require('../../assets/img/icon_bed.png')}
                style={reserveDtStyles.icoInfo}
              />
              <Text style={[reserveStyles.roomDetailTxt]}>{roomInfo?.bed}</Text>
            </View>
            <View style={reserveStyles.roomDetailWrap}>
              <FastImage
                source={require('../../assets/img/icon_space.png')}
                style={reserveDtStyles.icoInfo}
              />
              <Text style={[reserveStyles.roomDetailTxt]}>
                {`area`} : {roomInfo?.area}
              </Text>
            </View>
          </View>
          <InfoCompoent />
        </View>
      </View>
    );
  };

  if(Platform.OS === 'android'){
    StatusBar.setBackgroundColor("#000");
    // StatusBar.setTranslucent(false);
    StatusBar.setBarStyle("light-content");
  }

  return (
    <SafeAreaView style={[layoutStyles.container, layoutStyles.containerBlack]}>
      <StatusBar translucent={false} backgroundColor={"#000"} barStyle={"light-content"}/>
      <View style={layoutStyles.container}>
        <Header title={t('common:roomInfo')} />

        <FlatList data={[]} ListHeaderComponent={renderComponent()} />

        <ButtonComponent
          style={[buttonStyles.bgBlue, buttonStyles.btnBdrNone]}
          onPress={() =>
            navigation.navigate('Gallery', {
              images: roomInfo?.room_images,
            })
          }>
          <Text style={[buttonStyles.fontWhite]}>{t('common:seeGallery')}</Text>
        </ButtonComponent>
      </View>
    </SafeAreaView>
  );
};

export default RoomDetail;
