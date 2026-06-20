import React, {useState} from 'react';
import {View, SafeAreaView, ScrollView,StatusBar,Image,Dimensions, Platform} from 'react-native';
import {useTranslation} from 'react-i18next';
import layoutStyles from '../../assets/styles/layout';
import communityStyles from '../../assets/styles/community'
import Header from '../../components/Inc/HeaderComponent';
import ImgEvent01 from '../../assets/img/main_event_02_p1.jpg';
import ImgEvent02 from '../../assets/img/main_event_02_p2.jpg';
import ImgEvent03 from '../../assets/img/main_event_02_p3.jpg';
import ImgEvent04 from '../../assets/img/main_event_02_p4.jpg';
import ImgEvent05 from '../../assets/img/main_event_02_p5.jpg';

import Text from '../../components/Inc/TextComponent';
import ButtonComponent from '../../components/Inc/ButtonComponent'; //button component
import ModalComopnent from '../../components/Inc/Modal';
import Share from '../Feed/_Share';
import FastImage from 'react-native-fast-image';
import buttonStyles from '../../assets/styles/button';
import modalStyles from '../../assets/styles/modal';

const Event2 = ({navigation, route}) => {
  const {t, i18n} = useTranslation();
  const [modalVisibleShare, setmodalVisibleShare] = useState(false);
  const { width } = Dimensions.get('window');
  const ratio = 1.13;
  const style = {
    width,
    resizeMode: 'stretch',
  }

  if(Platform.OS === 'android'){
    StatusBar.setBackgroundColor("#000");
    // StatusBar.setTranslucent(false);
    StatusBar.setBarStyle("light-content");
  }
  
  return (
    <SafeAreaView style={[layoutStyles.container, layoutStyles.containerBlack]}>
      <StatusBar  translucent={false} backgroundColor={"#000"} barStyle={"light-content"}/>
      <View style={layoutStyles.containerBlack}>
        <Header title={t('common:event')} />
        <ScrollView>
          <View>
            <View style={communityStyles.imgWrap}>
              <Image source={ImgEvent01} style={[style,{height: width * 1.15}]} />
              <Image source={ImgEvent02} style={[style,{height: width * 4.3}]} />
              <Image source={ImgEvent03} style={[style,{height: width * 2.8}]} />
              <Image source={ImgEvent04} style={[style,{height: width * 4}]} />
              <Image source={ImgEvent05} style={[style,{height: width * 1}]} />
            </View>
          </View>
        </ScrollView>
      </View>
      <ModalComopnent
          modalVisible={modalVisibleShare}
          setModalVisible={setmodalVisibleShare}
          modalAlign={modalStyles.bottom}
          modalType={modalStyles.bottomView}>
          <Share />
        </ModalComopnent>
        <ButtonComponent
          title={t('common:joinEvent')}
          style={[buttonStyles.bgBlue, buttonStyles.btnBdrNone]}
          textType={[buttonStyles.fontWhite]}
        />
    </SafeAreaView>
  );
};
export default Event2;
