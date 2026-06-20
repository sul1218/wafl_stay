import React, {useState, useEffect} from 'react';
import {
  View,
  ScrollView,
  SafeAreaView,
  TextInput,
  BackHandler,
  StatusBar,
  Platform,
} from 'react-native';
import layoutStyles from '../../assets/styles/layout'; //layout style
import buttonStyles from '../../assets/styles/button'; //button style
import formStyles from '../../assets/styles/form'; //form style
import textStyles from '../../assets/styles/text'; //text style
import Text from '../../components/Inc/TextComponent'; //text component
import Header from '../../components/Inc/HeaderComponent'; //header component
import ButtonComponent from '../../components/Inc/ButtonComponent'; //button component
import {useTranslation} from 'react-i18next';
import {useSelector} from 'react-redux';
import ModalComponent from '../../components/Inc/Modal';
import {Formik} from 'formik';
import {useNavigation} from '@react-navigation/native';
import {hotelDetailCreators} from './HotelDetail/redux/hotelDetail.action';
import {useDispatch} from 'react-redux';
import {ValidationSchema} from './HotelDetail/utils';

// Reservation confirm - Non member
const VisitPlanNm = ({navigation, route}) => {
  const navigation2 = useNavigation();
  const [modalVisible, setModalVisible] = useState(false);
  const [modalVisible2, setModalVisible2] = useState(false);

  const {t, i18n} = useTranslation();
  const {loginUser} = useSelector(state => state.user);
  const dispatch = useDispatch();
  useEffect(() => {
    loginUser?.accessToken ? setModalVisible2(false) : setModalVisible2(true);
  }, [loginUser]);

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => true,
    );
    return () => backHandler.remove();
  }, []);

  const fnOpenModal = () => {
    setModalVisible(true);
  };

  const selectedLanguageCode = i18n.language;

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
        <Header
          title={t('common:reservationConfirm')}
          route={'Tab1'}
          params={route.params}
        />
        <ScrollView style={[layoutStyles.centerPadding]}>
          <View style={layoutStyles.pageBottom}>
            <Formik
              initialValues={{
                resv_email: '',
                resv_no: '',
              }}
              validationSchema={ValidationSchema(t)}
              onSubmit={values => {
                dispatch(
                  hotelDetailCreators.bookingSearch({
                    email: values.resv_email,
                    resv_no: values.resv_no,
                    lang_cd: selectedLanguageCode,
                  }),
                );
              }}>
              {({handleChange, values, handleSubmit, errors, touched}) => (
                <>
                  <View style={formStyles.inputBox}>
                    <Text style={formStyles.comTextLabel}>
                      {t('common:reservationConfirmEmail')}
                    </Text>
                    <TextInput
                      style={[formStyles.comTextInput]}
                      placeholder={t('common:enterTextWithMark')}
                      onChangeText={handleChange('resv_email')}
                      label={'Resv_Email'}
                      value={values.resv_email}
                    />
                    <Text
                      style={[
                        formStyles.textInputComment,
                        textStyles.alertRed,
                      ]}>
                      {touched.resv_email && errors.resv_email}
                    </Text>
                  </View>
                  <View style={formStyles.inputBox}>
                    <Text style={formStyles.comTextLabel}>
                      {t('common:reservationNumber')}
                    </Text>
                    <TextInput
                      style={[formStyles.comTextInput]}
                      placeholder={t('common:enterReservationNumber')}
                      onChangeText={handleChange('resv_no')}
                      label={'Resv_No'}
                      value={values.resv_no}
                    />
                    <Text
                      style={[
                        formStyles.textInputComment,
                        textStyles.alertRed,
                      ]}>
                      {touched.resv_no && errors.resv_no}
                    </Text>
                  </View>
                  <ButtonComponent
                    onPress={handleSubmit}
                    style={[buttonStyles.bgBlue, buttonStyles.btnMt15]}
                    title="조회하기"
                    textType={[buttonStyles.fontWhite]}
                  />
                  {/* Modal */}
                  <ModalComponent
                    modalVisible={modalVisible}
                    setModalVisible={setModalVisible}>
                    <View style={{width: '100%', height: 100}}>
                      <Text style={textStyles.modalText}>
                        {t('common:thereNoMatchList')}
                      </Text>
                      <View style={[buttonStyles.wrap, buttonStyles.wrapSpace]}>
                        <ButtonComponent
                          title={t('common:check')}
                          // onPress={() => navigation.navigate('VisitPlanNmDetail')}
                          onPress={() => setModalVisible(false)}
                          style={[buttonStyles.bgBlue, buttonStyles.btnSm]}
                          textType={[
                            buttonStyles.fontWhite,
                            buttonStyles.font15,
                          ]}
                        />
                      </View>
                    </View>
                  </ModalComponent>
                </>
              )}
            </Formik>
          </View>
        </ScrollView>
      </View>

      <ModalComponent
        modalVisible={modalVisible2}
        setModalVisible={setModalVisible2}
        closeNav={'Tab1'}>
        <Text style={textStyles.modalText}>
          {t('common:ReservationConfirmationTab1')} {'\n'}
          {t('common:ReservationConfirmationTab2')}
        </Text>
        <View style={[buttonStyles.roomButton, buttonStyles.wrapSpace]}>
          <ButtonComponent
            title={t('common:nonMembers')}
            style={[
              buttonStyles.bgWhite,
              buttonStyles.btnSm,
              buttonStyles.many,
            ]}
            textType={[buttonStyles.fontBlack, buttonStyles.font15]}
            onPress={() => {
              setModalVisible2(false);
            }}
          />
          <ButtonComponent
            title={t('common:doLogin')}
            style={[buttonStyles.bgBlue, buttonStyles.btnSm, buttonStyles.many]}
            textType={[buttonStyles.fontWhite, buttonStyles.font15]}
            onPress={() =>
              navigation.navigate('Tab1', {
                screen: 'Login',
                params: {nav: 'Tab3'},
              })
            }
          />
        </View>
      </ModalComponent>
    </SafeAreaView>
  );
};
export default VisitPlanNm;
