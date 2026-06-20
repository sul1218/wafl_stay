import React, { useState } from 'react';
import { View, TextInput, SafeAreaView, StatusBar, Platform, Alert, TouchableWithoutFeedback, Keyboard } from 'react-native';
import { Formik } from 'formik';
import layoutStyles from '../../../assets/styles/layout';
import textStyles from '../../../assets/styles/text';
import buttonStyles from '../../../assets/styles/button';
import formStyles from '../../../assets/styles/form';
import loginStyles from '../../../assets/styles/login';
import Text from '../../../components/Inc/TextComponent';
import ButtonComponent from '../../../components/Inc/ButtonComponent';
import ModalComponent from '../../../components/Inc/Modal';
import { ValidationSchema } from './utils';
import { useTranslation } from 'react-i18next';
import qs from 'qs';
import { BASE_URL } from '../../../config';
import axios from 'axios';

const PwRegex = /^(?=.*[a-zA-Z])(?=.*[!@#$%^*+=-])(?=.*[0-9]).{8,16}$/;

const NewPw = ({ navigation, route }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const { t } = useTranslation();

  const fnOpenModal = () => {
    setModalVisible(true);
  };


  console.log(route);

  if (Platform.OS === 'android') {
    StatusBar.setBackgroundColor("#000");
    // StatusBar.setTranslucent(false);
    StatusBar.setBarStyle("light-content");
  }

  function getTimestampInMilliSeconds() {
    return Math.floor(Date.now());
  }


  return (
    <SafeAreaView style={[layoutStyles.container, layoutStyles.containerBlack]}>
      <StatusBar translucent={false} backgroundColor={"#000"} barStyle={"light-content"} />
      <TouchableWithoutFeedback onPress={()=> Keyboard.dismiss()}>
      <View style={[layoutStyles.container, layoutStyles.centerPadding]}>
        <Text style={loginStyles.header}>
          {t('common:atWafleStay')}
          {'\n'}
          {t('common:welcome')}
        </Text>
        <Formik
          initialValues={{
            password: '',
            confirmPassword: '',
          }}
          onSubmit={(values, { resetForm }) => {
            

            let data = qs.stringify({
              user_id: route?.params?.email,
              user_pwd_new: values.password
            });

            let config = {
              method: 'put',
              maxBodyLength: Infinity,
              url: `${BASE_URL}/user/modify/pwd2`,
              headers: {
                'x-ncp-apigw-timestamp': `${getTimestampInMilliSeconds()}`,
                //'x-ncp-apigw-signature-v2': `${getTimestampInMilliSeconds()}`,
                'Content-Type': 'application/x-www-form-urlencoded',
              },
              data: data,
            };

            axios
              .request(config)
              .then(response => {
                const data = response.data;
                console.log(data);
                if (data.messageCode === 200) {
                  fnOpenModal();
                  resetForm();
                }
              })
              .catch(error => {
                console.log(error);
              });


          }}
          validationSchema={ValidationSchema(t)}>
          {({ handleChange, values, handleSubmit, errors }) => (
            <>
              <View style={formStyles.inputBox}>
                <Text style={formStyles.comTextLabel}>
                  {t('common:newPassword')}
                </Text>
                <TextInput
                  style={[formStyles.comTextInput]}
                  placeholder={t('common:digitsNumbersIncluding')}
                  maxLength={16}
                  value={values.password}
                  label={'Password'} 
                  secureTextEntry={true}
                  onChangeText={handleChange('password')}
                />
                {/* <Text
                  style={[formStyles.textInputComment, textStyles.alertRed]}>
                  {touched.password && errors.password}
                </Text> */}
              </View>
              <View style={formStyles.inputBox}>
                <Text style={formStyles.comTextLabel}>
                  {t('common:verifyPassword')}
                </Text>
                <TextInput
                  style={[formStyles.comTextInput]}
                  placeholder={t('common:enterPasswordAgain')}
                  value={values.confirmPassword}
                  label={'ConfirmPassword'}
                  maxLength={16}
                  secureTextEntry={true}
                  onChangeText={handleChange('confirmPassword')}
                />
                {/* <Text
                  style={[formStyles.textInputComment, textStyles.alertRed]}>
                  {touched.confirmPassword && errors.confirmPassword}
                </Text> */}
              </View>
              <ButtonComponent
                onPress={()=> {
                  console.log(values.password);
                  if (values.password === '') {
                    console.log('0909090');
                    Alert.alert(t('common:pleaseEnterPassword'));
                  }else if (!PwRegex.test(values.password)) {
                    Alert.alert(
                      t('common:alert'),
                      t('common:joinFormPwReg'),
                      [
                        {
                          text: 'ok',
                          onPress: () => { },
                          style: 'cancel',
                        },
                      ],
                      {
                        cancelable: false,
                      },
                    );
                    return false;
      
                  }
                  else if (values.confirmPassword === '') {
                    Alert.alert(t('common:enterPasswordAgain'));
                  } else if (values.password !== values.confirmPassword) {
                    Alert.alert(t('common:passwordDoNotMatch'));
                  } 
                  handleSubmit();
                }}
                style={[buttonStyles.bgBlue, buttonStyles.btnMt15]}
                title={t('common:resetComplete')}
                textType={[buttonStyles.fontWhite]}
              />
            </>
          )}
        </Formik>
      </View>
      </TouchableWithoutFeedback>
      {/* Modal */}
      <ModalComponent
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}>
        <Text style={[textStyles.modalText]}>
          {t('common:passwordResetComplete')}
        </Text>
        <ButtonComponent
          onPress={() => navigation.navigate('Login')}
          style={[buttonStyles.bgBlue, buttonStyles.btnSm]}
          title={t('common:login')}
          textType={[buttonStyles.fontWhite, buttonStyles.font15]}
        />
      </ModalComponent>
    </SafeAreaView>
  );
};
export default NewPw;
