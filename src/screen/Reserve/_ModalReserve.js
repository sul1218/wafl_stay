import React from 'react';
import {View, ScrollView} from 'react-native';
import reserveStyles from '../../assets/styles/reserve';
import layoutStyles from '../../assets/styles/layout';
import Text from '../../components/Inc/TextComponent';
import buttonStyles from '../../assets/styles/button'; //button style
import ButtonComponent from '../../components/Inc/ButtonComponent'; //button component
import {useTranslation} from 'react-i18next';
import FastImage from 'react-native-fast-image';

export default function ModalPay(props) {
  
  const {t} = useTranslation();
  return (
    <ScrollView style={layoutStyles.modalWrap}>
      <View style={layoutStyles.modalTitWrap}>
        <FastImage
          source={require('../../assets/img/icon_question.png')}
          style={layoutStyles.modalIcoQuestion}
        />
        <Text style={layoutStyles.modalTit}>{t('common:precautions')}</Text>
      </View>
      <View style={layoutStyles.modalContent}>
        <View style={[layoutStyles.flexRowStart, layoutStyles.modalItem]}>
          <View style={reserveStyles.dot} />
          <Text style={reserveStyles.contTxt}>
            예약 금액이 직불/신용카드로 즉시 청구됩니다.
          </Text>
        </View>
        <View style={[layoutStyles.flexRowStart, layoutStyles.modalItem]}>
          <View style={reserveStyles.dot} />
          <Text style={reserveStyles.contTxt}>
            정해진 시간보다 늦게 체크인하거나 일찍 체크아웃하실 경우 환불되지
            않습니다.
          </Text>
        </View>
        <View style={[layoutStyles.flexRowStart, layoutStyles.modalItem]}>
          <View style={reserveStyles.dot} />
          <Text style={reserveStyles.contTxt}>
            숙박을 연장하려면 새로 예약하셔야 합니다.
          </Text>
        </View>
        <View style={[layoutStyles.flexRowStart, layoutStyles.modalItem]}>
          <View style={reserveStyles.dot} />
          <Text style={reserveStyles.contTxt}>
            도착 시 프런트 데스크 직원이 도와드립니다. 자세한 내용은 예약 확인
            메일에 나와 있는 연락처 정보를 숙박 시설에 문의해 주시기 바랍니다.
          </Text>
        </View>
      </View>
      <ButtonComponent
        onPress={()=> props?.setModalVisible(false)}
        style={[buttonStyles.bgBlue, layoutStyles.BtnModalPayOk]}
        title={t('common:check')}
        textType={[buttonStyles.fontWhite]}
      />
    </ScrollView>
  );
}
