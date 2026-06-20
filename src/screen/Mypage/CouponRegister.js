import React, {useState} from 'react';
import { View, TextInput, SafeAreaView, ScrollView, TouchableOpacity,StatusBar, Platform} from "react-native";
import {useTranslation} from 'react-i18next';
import commonStyles from '../../assets/styles/common';
import layoutStyles from '../../assets/styles/layout';
import formStyles from '../../assets/styles/form';
import buttonStyles from '../../assets/styles/button';
import textStyles from '../../assets/styles/text';
import communityStyles from '../../assets/styles/community';
import myStyles from '../../assets/styles/mypage';

import Header from '../../components/Inc/HeaderComponent';
import Text from '../../components/Inc/TextComponent';
import ModalComponent from '../../components/Inc/Modal';
import ButtonComponent from '../../components/Inc/ButtonComponent'; 

const CouponRegister = ({ navigation, route }) => {
  const [modalVisible, setModalVisible] = useState(false);
	const fnOpenModal = () => {
	  setModalVisible(true);
	};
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
        <Header title={t('common:accommodationVoucherDetails')} />
        <ScrollView>
          <View style={layoutStyles.pageBottom}>
            <View style={[layoutStyles.tab,communityStyles.tab]}>
              {/* tab selected : add 'layoutStyles.isSelected, layoutStyles.isSelectedTxt' */}
              <TouchableOpacity onPress={() => navigation.navigate('CouponList')} style={[layoutStyles.link]}>
                <Text style={[layoutStyles.linkTxt]}>{t('common:remainingVoucher')}</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => navigation.navigate('CouponRegister')} style={[layoutStyles.link, layoutStyles.isSelected]}>
                <Text style={[layoutStyles.linkTxt, layoutStyles.isSelectedTxt]}>{t('common:addVoucher')}</Text>
              </TouchableOpacity>
            </View>
            <View style={communityStyles.topWrap}>
              <Text style={formStyles.comTextLabel}>{t('common:voucherRegistration')}</Text>
              <TextInput
                style={formStyles.comTextInput} 
                placeholder={t('common:errorEnterVoucher')}
              />
              <ButtonComponent
                onPress={fnOpenModal}
                style={[buttonStyles.bgBlue, buttonStyles.btnMt15]} 
                title={t('common:voucherRegistration')}
                textType={[buttonStyles.fontWhite]} />          
            </View>
            <View style={myStyles.noticeWrap}>
              <Text style={myStyles.noticeTit}>{t('common:howToUse')}</Text>
              <View style={[communityStyles.listWrap]}>
                <View style={[layoutStyles.flexRowStart2, myStyles.item]}>
                  <View style={commonStyles.dot} />
                  <Text style={myStyles.walletTxt2}>
                    {t('common:noticeUseVoucher')}
                  </Text>
                </View>
                <View style={[layoutStyles.flexRowStart2, myStyles.item]}>
                  <View style={commonStyles.dot} />
                  <Text style={myStyles.walletTxt2}>
                    {t('common:noticeRemainingVoucher')}
                  </Text>
                </View>
                <View style={[layoutStyles.flexRowStart2, myStyles.item]}>
                  <View style={commonStyles.dot} />
                  <Text style={myStyles.walletTxt2}>
                    {t('common:noticeCannotUseVoucher')}
                  </Text>
                </View>
              </View>
            </View>
          </View>
          {/* Popup */}
          <ModalComponent modalVisible={modalVisible} setModalVisible={setModalVisible}>
            <Text style={textStyles.modalText}>{t('common:notMatcheVoucher')}</Text>
            <View style={[buttonStyles.wrap, buttonStyles.wrapSpace]}>
              <ButtonComponent title={t('common:check')} style={[buttonStyles.bgBlue, buttonStyles.btnSm, myStyles.btnCouponModal]} textType={[buttonStyles.fontWhite, buttonStyles.font15]} />
            </View>
          </ModalComponent>
          <ModalComponent modalVisible={modalVisible} setModalVisible={setModalVisible}>
            <Text style={textStyles.modalText}>{t('common:successRegistrationVoucher')}</Text>
            <ButtonComponent title={t('common:check')} style={[buttonStyles.bgBlue, buttonStyles.btnSm, myStyles.btnCouponModal]} textType={[buttonStyles.fontWhite, buttonStyles.font15]} />
          </ModalComponent>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};
export default CouponRegister;