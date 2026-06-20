import React, {useState} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import commonStyles from '../../assets/styles/common';
import {useTranslation} from 'react-i18next';
import FastImage from 'react-native-fast-image';
import {useNavigation} from '@react-navigation/native';

const FooterPage = ({route, ...props}) => {
  const {t} = useTranslation();
  const navigation = useNavigation();

  return (
    <View style={props.style}>
      <View style={commonStyles.footerLogo}>
        <FastImage 
          resizeMode={FastImage.resizeMode.contain}
          style={commonStyles.imgFooterLogo}
          source={require('../../assets/img/img_footer_logo.png')}
        />
      </View>
      <View style={[commonStyles.footerBox, commonStyles.flexRow]}>
        <TouchableOpacity onPress={() => navigation.navigate('Terms')}>
          <Text style={[commonStyles.footerTxtLink, commonStyles.pdL0]}>
            {t('common:termsOfUse')}
          </Text>
        </TouchableOpacity>
        <View style={commonStyles.bar} />
        <TouchableOpacity onPress={() => navigation.navigate('Private')}>
          <Text style={commonStyles.footerTxtLink}>
            {t('common:privacyPolicy')}
          </Text>
        </TouchableOpacity>
      </View>
      <View style={commonStyles.footerBox}>
        <View style={commonStyles.flexRow}>
          <Text style={commonStyles.footerTxt}>
            {t('common:companyNameSynaptic')}
          </Text>
          <Text style={commonStyles.footerTxt}>
            {t('common:representiveNameSeil')}
          </Text>
        </View>
        <Text style={commonStyles.footerTxt}>
          {t('common:buisnessRegisterNumber')}422-86-01896
        </Text>
        <Text style={commonStyles.footerTxt}>
          {t('common:flooradressbeoul')}{' '}
        </Text>
        <Text style={commonStyles.footerTxt}>{t('common:roomDongAyang')}</Text>
        
        <Text style={commonStyles.footerTxt}>
          고객센터 : 1533-7901
        </Text>
        <Text style={commonStyles.footerTxt}>
          통신판매업 신고 : 2022-안양 동안-0425 호
        </Text>
        <Text style={commonStyles.footerTxt}>
          관광사업등록 : 제2022-000001호
        </Text>

        <Text style={commonStyles.footerTxt}>
          {t('common:emailInfo')} info@wafflestay.kr
        </Text>
        <Text style={commonStyles.footerTxt}>Copyright ©Wafflestay</Text>
      </View>
    </View>
  );
};

export default FooterPage;
