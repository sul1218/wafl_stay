import React from 'react';
import {View, SafeAreaView} from 'react-native';
import layoutStyles from '../../assets/styles/layout';
import buttonStyles from '../../assets/styles/button';
import okStyles from '../../assets/styles/ok';
import Text from '../../components/Inc/TextComponent';
import ButtonComponent from '../../components/Inc/ButtonComponent';
import {useTranslation} from 'react-i18next';
import FastImage from 'react-native-fast-image';
const WriteReviewOk = ({navigation, route}) => {
  const {t} = useTranslation();
  return (
    <SafeAreaView style={layoutStyles.container}>
      <View style={okStyles.container}>
        <FastImage
          source={require('../../assets/img/img_reserve_ok.png')}
          style={okStyles.img}
        />
        <View style={okStyles.txtWrap}>
          <Text style={[okStyles.txt, okStyles.point]}>
            {t('common:reviewCompleted')}
          </Text>
          <Text style={okStyles.txt}>{t('common:youCanSeeYourReview')}</Text>
        </View>
        <View style={[buttonStyles.wrap, buttonStyles.wrapSpace]}>
          <ButtonComponent
            onPress={() => navigation.navigate('Tab1')}
            style={[
              buttonStyles.lineBlue,
              buttonStyles.btnSm,
              buttonStyles.many,
            ]}
            title={t('common:toHome')}
            textType={[buttonStyles.fontBlue, buttonStyles.font15]}
          />
          <ButtonComponent
            onPress={() => navigation.navigate('ReviewReserve', 'Reserve')}
            style={[buttonStyles.bgBlue, buttonStyles.btnSm, buttonStyles.many]}
            title={t('common:reviewWrittenByMe')}
            textType={[buttonStyles.fontWhite, buttonStyles.font15]}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};
export default WriteReviewOk;
