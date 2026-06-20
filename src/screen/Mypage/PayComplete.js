import React, {useState} from 'react';
import {
  View,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Platform,
} from 'react-native';
import {useTranslation} from 'react-i18next';
import layoutStyles from '../../assets/styles/layout';
import reserveDtStyles from '../../assets/styles/reserveDetail';
import buttonStyles from '../../assets/styles/button';
import communityStyles from '../../assets/styles/community';
import myStyles from '../../assets/styles/mypage';
import Header from '../../components/Inc/HeaderComponent';
import Text from '../../components/Inc/TextComponent';
import ButtonComponent from '../../components/Inc/ButtonComponent';
import FastImage from 'react-native-fast-image';

const PayComplete = ({navigation, route}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const fnOpenModal = () => {
    setModalVisible(true);
  };
  const {t, i18n} = useTranslation();
  if (Platform.OS === 'android') {
    StatusBar.setBackgroundColor('#000');
    // StatusBar.setTranslucent(false);
    StatusBar.setBarStyle('light-content');
  }

  return (
    <SafeAreaView style={[layoutStyles.container, layoutStyles.containerBlack]}>
      <StatusBar
        translucent={false}
        backgroundColor={'#000'}
        barStyle={'light-content'}
      />
      <View style={layoutStyles.container}>
        <Header title={t('common:golfTripPaymentDetails')} />
        <ScrollView>
          <View style={layoutStyles.pageBottom}>
            <View style={communityStyles.contWrap}>
              <View style={reserveDtStyles.infoBox}>
                <Text style={[communityStyles.title, communityStyles.itemTit]}>
                  {t('common:payInfo')}
                </Text>
                <View style={[layoutStyles.icoBlack, layoutStyles.posRight]}>
                  <Text style={layoutStyles.icoBlackTxt}>
                    {t('common:completePayment')}
                  </Text>
                </View>
              </View>
              <View style={[layoutStyles.flexRowStart]}>
                <FastImage
                  source={require('../../assets/img/img_special_banner.png')}
                  style={reserveDtStyles.infoThumbnail}
                />
                <View style={communityStyles.itemBox}>
                  <Text
                    style={[
                      communityStyles.title,
                      [communityStyles.title, communityStyles.itemTit],
                    ]}>
                    3월 기획전 프리미엄 패키지
                  </Text>
                  <Text style={communityStyles.date}>
                    2023.03.01 ~ 2023.05.01
                  </Text>
                  <Text style={communityStyles.txt}>
                    제주도의 넓은 평원에서 라운딩을 즐겨보세요.
                  </Text>
                </View>
              </View>
            </View>

            <View style={[myStyles.detailBorderWrap]}>
              <View style={reserveDtStyles.infoBox}>
                <Text style={[communityStyles.title, communityStyles.itemTit]}>
                  {t('common:payInfo')}
                </Text>
              </View>
              <View style={[reserveDtStyles.infoBox]}>
                <Text style={reserveDtStyles.infoTxt}>
                  {t('common:paymentPrice')}
                </Text>
                <Text style={reserveDtStyles.infoTxt}>
                  15,000,000{t('common:currency')}
                </Text>
              </View>
              <View style={[reserveDtStyles.infoBox, reserveDtStyles.total2]}>
                <Text style={reserveDtStyles.infoTxt}>
                  {t('common:totalPrice')}
                </Text>
                <Text style={reserveDtStyles.roomTxt}>
                  507,000{t('common:currency')}
                </Text>
              </View>
              <View style={[reserveDtStyles.infoBox, reserveDtStyles.total2]}>
                <Text style={reserveDtStyles.infoTxt}>
                  {t('common:paidWay')}
                </Text>
                <View>
                  <Text style={reserveDtStyles.infoTxt}>
                    {t('common:deposit')}
                  </Text>
                  <Text style={reserveDtStyles.infoTxt}>
                    국민:252-58-41575 (김와플)
                  </Text>
                </View>
              </View>
              <View style={[reserveDtStyles.infoBox]}>
                <Text style={reserveDtStyles.infoTxt}>
                  {t('common:applicationDate')}
                </Text>
                <Text style={reserveDtStyles.infoTxt}>2023.03.01</Text>
              </View>
              <View style={[reserveDtStyles.infoBox]}>
                <Text style={reserveDtStyles.infoTxt}>
                  {t('common:paymentStatus')}
                </Text>
                <Text style={reserveDtStyles.infoTxt}>
                  {t('common:completePayment')}
                </Text>
              </View>
            </View>
          </View>
        </ScrollView>
        <ButtonComponent
          title={t('common:refund')}
          onPress={() => navigation.navigate('Pay')}
          style={[buttonStyles.bgBlue, buttonStyles.btnBdrNone]}
          textType={[buttonStyles.fontWhite]}
        />
      </View>
    </SafeAreaView>
  );
};
export default PayComplete;
