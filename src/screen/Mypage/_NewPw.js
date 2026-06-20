import React, { useState } from 'react';
import { View, TextInput, SafeAreaView, Alert } from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import layoutStyles from '../../assets/styles/layout';
import textStyles from '../../assets/styles/text';
import buttonStyles from '../../assets/styles/button';
import formStyles from '../../assets/styles/form';
import loginStyles from '../../assets/styles/login';
import Text from '../../components/Inc/TextComponent';
import ButtonComponent from '../../components/Inc/ButtonComponent';
// import {ValidationSchema} from './utils';
import { useTranslation } from 'react-i18next';
import { ValidationSchemaForWrite } from './utils';
import { useSelector } from 'react-redux';
import qs from 'qs';
import { BASE_URL } from '../../config';
import axios from 'axios';

const NewPw = ({ navigation, route, setModalVisible }) => {
  const { t } = useTranslation();
  const { loginUser } = useSelector(state => state.user);

  console.log(loginUser.accessToken);

  return (
    <SafeAreaView style={layoutStyles.modalWrap}>
      <View style={[layoutStyles.modalTitWrap, layoutStyles.modalTitCenter]}>
        <Text style={layoutStyles.modalTit}>{t('common:changePassword')}</Text>
      </View>
      <Formik
        initialValues={{
          user_pwd_old: '',
          user_pwd_new: '',
          user_pwd_new2: '',
        }}
        onSubmit={(values) => {
          let data = qs.stringify({
            'user_pwd_old': values.user_pwd_old,
            'user_pwd_new': values.user_pwd_new,
          });

          var config = {
            method: 'put',
            maxBodyLength: Infinity,
            url: `${BASE_URL}/user/modify/pwd`,
            headers: {
              'Authorization': `Bearer ${loginUser.accessToken}`
            },
            data: data
          };

          axios(config)
            .then(function (response) {
              const {messageCode, messageString} = response.data;
              if(messageCode === 200){
                if(messageString === 'SUCCESS'){
                  Alert.alert(t('common:PasswordResetSuccessful'));
                  setModalVisible(false);
                }else{
                  Alert.alert(t('common:PasswordResetFailed'));
                }
              }
            })
            .catch(function (error) {
              console.log(error);
            });

        }}
      validationSchema={ValidationSchemaForWrite(t)}
      >
        {({ handleChange, values, handleSubmit, errors, touched }) => (
          <View style={layoutStyles.modalContent}>
            <View style={formStyles.inputBox}>
              <Text style={formStyles.comTextLabel}>
                {t('common:oldPassword')}
              </Text>
              <TextInput
                style={[formStyles.comTextInput]}
                placeholder={t('common:pleaseInclude')}
                label={'UserPwdOld'}
                value={values.user_pwd_old}
                onChangeText={handleChange('user_pwd_old')}
                secureTextEntry={true} 
              />
              <Text
                style={[formStyles.textInputComment, textStyles.alertRed]}>
                {touched.user_pwd_old && errors.user_pwd_old}
              </Text>
            </View>


            <View style={formStyles.inputBox}>
              <Text style={formStyles.comTextLabel}>
                {t('common:newPassword')}
              </Text>
              <TextInput
                style={[formStyles.comTextInput]}
                placeholder={t('common:pleaseInclude')}
                label={'UserPwdNew'}
                value={values.user_pwd_new}
                onChangeText={handleChange('user_pwd_new')}
                secureTextEntry={true} 
              />
              <Text
                style={[formStyles.textInputComment, textStyles.alertRed]}>
                {touched.user_pwd_new && errors.user_pwd_new}
              </Text>
            </View>
            <View style={formStyles.inputBox}>
              <Text style={formStyles.comTextLabel}>
                {t('common:verifyPassword')}
              </Text>
              <TextInput
                style={[formStyles.comTextInput]}
                placeholder={t('common:pleaseInclude')}
                label={'UserPwdNew2'}
                value={values.user_pwd_new2}
                onChangeText={handleChange('user_pwd_new2')}
                secureTextEntry={true} 
              />
              <Text
                style={[formStyles.textInputComment, textStyles.alertRed]}>
                {touched.user_pwd_new2 && errors.user_pwd_new2}
              </Text>
            </View>
            <ButtonComponent
              onPress={handleSubmit}
              style={[
                buttonStyles.bgBlue,
                buttonStyles.bgBlue,
                buttonStyles.btnMt15,
              ]}
              title={t('common:resetPassword')}
              textType={[buttonStyles.fontWhite]}
            />
          </View>
        )}
      </Formik>

    </SafeAreaView>
  );
};
export default NewPw;
