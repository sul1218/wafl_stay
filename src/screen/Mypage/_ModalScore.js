import React from 'react';
import {View, ScrollView} from 'react-native';
import {useTranslation} from 'react-i18next';
import layoutStyles from '../../assets/styles/layout';
import Text from '../../components/Inc/TextComponent';
import buttonStyles from '../../assets/styles/button'; //button style
import ButtonComponent from '../../components/Inc/ButtonComponent'; //button component
import myStyles from '../../assets/styles/mypage';
import FastImage from 'react-native-fast-image';

export default function ModalScore({setModalVisible}) {
  const {t, i18n} = useTranslation();
  return (
    <ScrollView style={layoutStyles.modalWrap}>
      <View style={[layoutStyles.modalTitWrap, layoutStyles.modalTitCenter]}>
        <Text style={layoutStyles.modalTit}>{t('common:pointsGrade')}</Text>
      </View>
      <View style={layoutStyles.modalContent}>
        <View style={[myStyles.modalItem]}>
          <View style={[myStyles.iconScore, myStyles.iconRed]}>
            <Text style={myStyles.iconScoreTxt}>B</Text>
          </View>
          <Text style={myStyles.modalContTxt}>
            <Text style={myStyles.bold}>Bronze</Text>: 0{t('common:point')} ~
            299{t('common:point')} {t('common:less')}
          </Text>
        </View>
        <View style={[myStyles.modalItem]}>
          <View style={[myStyles.iconScore, myStyles.iconRed]}>
            <Text style={myStyles.iconScoreTxt}>S</Text>
          </View>
          <Text style={myStyles.modalContTxt}>
            <Text style={myStyles.bold}>Silver</Text>: 300{t('common:point')} ~
            599{t('common:point')} {t('common:less')}
          </Text>
        </View>
        <View style={[myStyles.modalItem]}>
          <View style={[myStyles.iconScore, myStyles.iconRed]}>
            <Text style={myStyles.iconScoreTxt}>G</Text>
          </View>
          <Text style={myStyles.modalContTxt}>
            <Text style={myStyles.bold}>Gold</Text>: 600{t('common:point')} ~
            899{t('common:point')} {t('common:less')}
          </Text>
        </View>
        <View style={[myStyles.modalItem]}>
          <View style={[myStyles.iconScore, myStyles.iconRed]}>
            <Text style={myStyles.iconScoreTxt}>P</Text>
          </View>
          <Text style={myStyles.modalContTxt}>
            <Text style={myStyles.bold}>Platinum</Text>: 900{t('common:point')}{' '}
            ~ 1199{t('common:point')} {t('common:less')}
          </Text>
        </View>
        <View style={[myStyles.modalItem]}>
          <View style={[myStyles.iconScore, myStyles.iconRed]}>
            <Text style={myStyles.iconScoreTxt}>V</Text>
          </View>
          <Text style={myStyles.modalContTxt}>
            <Text style={myStyles.bold}>VIP</Text>: 1200{t('common:point')}{' '}
            {t('common:more')}
          </Text>
        </View>
      </View>
      <ButtonComponent
        style={[buttonStyles.bgBlue, layoutStyles.BtnModalPayOk]}
        title={t('common:check')}
        textType={[buttonStyles.fontWhite]}
        onPress={() => {
          setModalVisible(false);
        }}
      />
    </ScrollView>
  );
}
