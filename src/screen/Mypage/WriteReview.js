import React, {useState} from 'react';
import { View, ScrollView,  SafeAreaView,TextInput,StatusBar, Platform } from "react-native";
import {useTranslation} from 'react-i18next';
import layoutStyles from '../../assets/styles/layout'; //layout style
import buttonStyles from '../../assets/styles/button'; //button style
import textStyles from '../../assets/styles/text';
import myStyles from '../../assets/styles/mypage';
import formStyles from '../../assets/styles/form'; //form style
import reserveDtStyles from '../../assets/styles/reserveDetail'; //reserve style
import Text from '../../components/Inc/TextComponent'; //text component
import Header from '../../components/Inc/HeaderComponent'; //header component
import ButtonComponent from '../../components/Inc/ButtonComponent'; //button component
import ModalComponent from '../../components/Inc/Modal';
// Write review
const VisitPlanNm = ({ navigation, route }) => {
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
        <Header title={t('common:writeReview')} />
        <ScrollView>
          <View style={layoutStyles.pageBottom}>
            <View style={[layoutStyles.centerV,layoutStyles.detailWrapTop]}>
              <Text style={reserveDtStyles.hotelName}>그랜드 하얏트 서울</Text>
              <View style={reserveDtStyles.topWrap}>
                <Text style={reserveDtStyles.topRateNum}>4.5</Text>
                <Text style={reserveDtStyles.topRate}>- 5.0</Text>
                <Text style={reserveDtStyles.topTxt}>{t('common:superBest')}</Text>
              </View>
            </View>
            <View style={layoutStyles.centerPadding}>
              <View style={reserveDtStyles.rateWrap}>
                <View style={reserveDtStyles.rateTxtWrap}>
                  <Text style={reserveDtStyles.rateTxt}>{t('common:clean')}</Text>
                  <Text style={reserveDtStyles.rateNum}><Text style={reserveDtStyles.rateSelectedTxt}>4</Text>/5</Text>
                </View>
                <View style={reserveDtStyles.graph}>
                  <View style={[reserveDtStyles.graphSelected, {width: '80%'}]}>
                    <Text style={reserveDtStyles.graphTxt}>{t('common:sayClean')}</Text>
                  </View>
                </View>
              </View>
              <View style={reserveDtStyles.rateWrap}>
                <View style={reserveDtStyles.rateTxtWrap}>
                  <Text style={reserveDtStyles.rateTxt}>{t('common:employeeAndService')}</Text>
                  <Text style={reserveDtStyles.rateNum}><Text style={reserveDtStyles.rateSelectedTxt}>4</Text>/5</Text>
                </View>
                <View style={reserveDtStyles.graph}>
                  <View style={[reserveDtStyles.graphSelected, {width: '60%'}]}>
                    <Text style={reserveDtStyles.graphTxt}>{t('common:niceAndnice')}</Text>
                  </View>
                </View>
              </View>
              <View style={reserveDtStyles.rateWrap}>
                <View style={reserveDtStyles.rateTxtWrap}>
                  <Text style={reserveDtStyles.rateTxt}>{t('common:facilitiesService')}</Text>
                  <Text style={reserveDtStyles.rateNum}><Text style={reserveDtStyles.rateSelectedTxt}>4</Text>/5</Text>
                </View>
                <View style={reserveDtStyles.graph}>
                  <View style={[reserveDtStyles.graphSelected, {width: '40%'}]}>
                    <Text style={reserveDtStyles.graphTxt}>{t('common:convenientAndNice')}</Text>
                  </View>
                </View>
              </View>
              <View style={reserveDtStyles.rateWrap}>
                <View style={reserveDtStyles.rateTxtWrap}>
                  <Text style={reserveDtStyles.rateTxt}>{t('common:roomCondition')}</Text>
                  <Text style={reserveDtStyles.rateNum}><Text style={reserveDtStyles.rateSelectedTxt}>4</Text>/5</Text>
                </View>
                <View style={reserveDtStyles.graph}>
                  <View style={[reserveDtStyles.graphSelected, {width: '20%'}]}>
                  </View>
                    <Text style={reserveDtStyles.graphTxt}>{t('common:cleanAndNice')}</Text>
                </View>
              </View>
              <View style={reserveDtStyles.rateWrap}>
                <View style={reserveDtStyles.rateTxtWrap}>
                  <Text style={reserveDtStyles.rateTxt}>{t('common:eco')}</Text>
                  <Text style={reserveDtStyles.rateNum}><Text style={reserveDtStyles.rateSelectedTxt}>5</Text>/5</Text>
                </View>
                <View style={reserveDtStyles.graph}>
                  <View style={[reserveDtStyles.graphSelected, {width: '100%'}]}>
                    <Text style={reserveDtStyles.graphTxt}>{t('common:ecoFriendly')}</Text>
                  </View>
                </View>
              </View>
              <View style={reserveDtStyles.rateWrap}>
                <View style={reserveDtStyles.rateTxtWrap}>
                  <Text style={reserveDtStyles.rateTxt}>{t('common:reviewContent')}</Text>
                </View>
                <View>
                  <TextInput
                    editable
                    multiline={true}
                    numberOfLines={4}
                    placeholder={t('common:enterUseReview')}
                    style={formStyles.comTextInputLg}
                  />
                </View>
                <Text style={formStyles.comTextInputCnt}>0 / 200</Text>
              </View>
            </View>
          </View>
        </ScrollView>
        <ButtonComponent title={t('common:modificationsCompleted')} onPress={fnOpenModal} style={[buttonStyles.bgBlue, buttonStyles.btnMt15, buttonStyles.btnBdrNone]} textType={[buttonStyles.fontWhite]} />
      </View>
      {/* Popup */}
      <ModalComponent modalVisible={modalVisible} setModalVisible={setModalVisible}>
        <Text style={textStyles.modalText}>{t('common:editDone')}</Text>
        <ButtonComponent title={t('common:check')} style={[buttonStyles.bgBlue, buttonStyles.btnSm, myStyles.btnCouponModal]} textType={[buttonStyles.fontWhite, buttonStyles.font15]} onPress={() => setModalVisible(!modalVisible)}/>
      </ModalComponent>
    </SafeAreaView>
  );
};
export default VisitPlanNm;