import React, {useState} from 'react';
import {
  View,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Platform,
} from 'react-native';
import layoutStyles from '../../assets/styles/layout'; //layout style
import buttonStyles from '../../assets/styles/button'; //button style
import textStyles from '../../assets/styles/text'; //text style
import Text from '../../components/Inc/TextComponent'; //text component
import Header from '../../components/Inc/HeaderComponent'; //header component
import ButtonComponent from '../../components/Inc/ButtonComponent'; //button component
import ModalComponent from '../../components/Inc/Modal'; //modal component
import ReservedHotelInfo from './_reservedHotelInfo';
import {useTranslation} from 'react-i18next';

// Reservation detail - Non member
const VisitPlanNmDetailPage = ({navigation, route}) => {
  const {t} = useTranslation();
  const [modalVisible, setModalVisible] = useState(false);
  const fnOpenModal = () => {
    setModalVisible(true);
  };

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
        <Header title={t('common:reservationInfo')} />
        <ScrollView>
          <View style={layoutStyles.pageBottom}>
            <ReservedHotelInfo />
          </View>
        </ScrollView>
        <ButtonComponent
          onPress={fnOpenModal}
          style={[buttonStyles.bgBlue, buttonStyles.btnBdrNone]}
          title={t('common:refund')}
          textType={[buttonStyles.fontWhite]}
        />

        <ModalComponent
          modalVisible={modalVisible}
          setModalVisible={setModalVisible}>
          <Text style={textStyles.modalText}>
            {t('common:wouldYouCancelReservation')}
          </Text>
          <View style={[buttonStyles.wrap, buttonStyles.wrapSpace]}>
            <ButtonComponent
              title={t('common:cancel')}
              style={[
                buttonStyles.bgWhite,
                buttonStyles.btnSm,
                buttonStyles.many,
              ]}
              textType={[buttonStyles.fontBlack, buttonStyles.font15]}
              onPress={() => setModalVisible(!modalVisible)}
            />
            <ButtonComponent
              title={t('common:refund')}
              style={[
                buttonStyles.bgBlue,
                buttonStyles.btnSm,
                buttonStyles.many,
              ]}
              textType={[buttonStyles.fontWhite, buttonStyles.font15]}
            />
          </View>
        </ModalComponent>
      </View>
    </SafeAreaView>
  );
};

export default VisitPlanNmDetailPage;
