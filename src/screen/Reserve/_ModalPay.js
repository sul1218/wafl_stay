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
        <Text style={layoutStyles.modalTit}>
          WAFL {t('common:NotesPayment')}
        </Text>
      </View>
      <View style={layoutStyles.modalContent}>
        <View style={[layoutStyles.flexRowStart2, layoutStyles.modalItem]}>
          <View style={reserveStyles.dot} />
          <Text style={reserveStyles.contTxt}>
            결제 할 WAFL 수량보다, 나의 보유 WAFL 수량이 적을 경우에는 결제가
            되지 않습니다.
          </Text>
        </View>
        <View style={[layoutStyles.flexRowStart2, layoutStyles.modalItem]}>
          <View style={reserveStyles.dot} />
          <Text style={reserveStyles.contTxt}>
            나의 보유 ETH가 없을 경우에는 WAFL Token이 전송되지 않습니다.
          </Text>
        </View>
        <View style={[layoutStyles.flexRowStart2, layoutStyles.modalItem]}>
          <View style={reserveStyles.dot} />
          <Text style={reserveStyles.contTxt}>
            블록체인 네트워크 특성상 결제가 완료되기까지 최대 3분 정도 소요될 수
            있습니다.
          </Text>
        </View>
        <View style={[layoutStyles.flexRowStart2, layoutStyles.modalItem]}>
          <View style={reserveStyles.dot} />
          <Text style={reserveStyles.contTxt}>
            결제 할 WAFL 수량보다, 나의 보유 WAFL 수량이 적을 경우에는 결제가
            되지 않습니다.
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
