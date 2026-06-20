import React, {useState, useEffect} from 'react';
import {View, TextInput, SafeAreaView,StatusBar, Platform, Alert, Keyboard, TouchableWithoutFeedback} from 'react-native';
import {Formik} from 'formik';
import * as Yup from 'yup';
import layoutStyles from '../../../assets/styles/layout';
import textStyles from '../../../assets/styles/text';
import buttonStyles from '../../../assets/styles/button';
import formStyles from '../../../assets/styles/form';
import loginStyles from '../../../assets/styles/login';
import Text from '../../../components/Inc/TextComponent';
import ButtonComponent from '../../../components/Inc/ButtonComponent';
import {ValidationSchema} from './utils';
import {useTranslation} from 'react-i18next';
import Header from '../../../components/Inc/HeaderComponent';
import {useDispatch, useSelector} from 'react-redux';
import qs from 'qs';
import { BASE_URL } from '../../../config';
import axios from 'axios';
import {loginCreators} from '../Login/redux/login.action';


const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
const KoreaRegex = /^[ㄱ-ㅎ|가-힣]+$/;
const EngRegex = /^[a-z|A-Z]+$/;
const PwRegex = /^(?=.*[a-zA-Z])(?=.*[!@#$%^*+=-])(?=.*[0-9]).{8,16}$/;

const NewPw = ({navigation, route}) => {
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const {authCode} = useSelector(state => state.user);
  const [sendingCode, setSendingCode] = useState(false);
  function getTimestampInMilliSeconds() {
    return Math.floor(Date.now());
  }

  if(Platform.OS === 'android'){
    StatusBar.setBackgroundColor("#000");
    // StatusBar.setTranslucent(false);
    StatusBar.setBarStyle("light-content");
  }

  const handlePhoneNumber = () => {
    setSendingCode(false);
  };

  const SendAuthentication = value => {
    dispatch(loginCreators.sendCode2(value));
  };
  const mobileCert = mobile_no => {
     setSendingCode(true);
    const val = SendAuthentication(mobile_no);
  };

  useEffect(()=>{
    console.log(authCode);
  }, [authCode]);

  return (
    <SafeAreaView style={[layoutStyles.container, layoutStyles.containerBlack]}>
      <StatusBar translucent={false} backgroundColor={"#000"} barStyle={"light-content"}/>
      <View style={{backgroundColor: '#fff'}}>
        <Header title={t('common:resetPassword')} />
      </View>
      <TouchableWithoutFeedback onPress={()=> Keyboard.dismiss()}>
      <View style={[layoutStyles.container, layoutStyles.centerPadding]}>
       
        <Text style={loginStyles.header}>
          {t('common:atWafleStay')}
          {'\n'}
          {t('common:welcome')}
        </Text>
        
        <Formik
          initialValues={{
            email: '',
            phoneNumber: '',
            verificationCode: '',
          }}
          onSubmit={(values, {resetForm}) => {

            let config = {
              method: 'get',
              maxBodyLength: Infinity,
              url: `${BASE_URL}/user/check/id2/${values.email}`,
              headers: {
                'x-ncp-apigw-timestamp': `${getTimestampInMilliSeconds()}`,
                //'x-ncp-apigw-signature-v2': `${getTimestampInMilliSeconds()}`,
                'Content-Type': 'application/x-www-form-urlencoded',
                data:{}
              }
            };

            axios
              .request(config)
              .then(response => {
                console.log(response.data);
                const data = response.data;
                console.log(data);
                if (data.messageCode === 200) {
                  const {totalCnt} = data.data;
                  if(totalCnt > 0){
                    navigation.navigate('NewPwOk', {email : values.email});
                    resetForm();
                  }else{
                    Alert.alert(t('common:idNotExist'));
                  }
   
                }
              })
              .catch(error => {
                console.log(error);
              });
 
          }}
          validationSchema={ValidationSchema(t)}>
          {({handleChange, values, handleSubmit, errors}) => (
            <>
              <View style={formStyles.inputBox}>
                <Text style={formStyles.comTextLabel}>
                  {t('common:emailId')}
                </Text>
                <TextInput
                  style={[formStyles.comTextInput]}
                  placeholder={t('common:pleaseInclude')}
                  value={values.email}
                  label={'Email'}
                  onChangeText={handleChange('email')}
                />
                {/* <Text
                  style={[formStyles.textInputComment,textStyles.alertRed]}>
                  {touched.email && errors.email}
                </Text> */}
              </View>
              <View style={formStyles.inputBox}>
                <Text style={formStyles.comTextLabel}>
                  {t('common:phoneNumber')}
                </Text>
                <View style={[buttonStyles.wrap, buttonStyles.wrapSpace]}>
                  <TextInput
                    style={[formStyles.comTextInput, formStyles.wrapTextInput]}
                    placeholder={'010-2323-2222'}
                    maxLength={13}
                    label={'PhoneNumber'}
                    keyboardType="numeric"
                    value={values.phoneNumber
                      .replace(/[^0-9]/g, '')
                      .replace(
                        /(\d{3})(\d{1,4})?(\d{1,4})?/,
                        (_, p1, p2, p3) => {
                          let result = '';
                          if (p1) result = `${p1}`;
                          if (p2) result += `-${p2}`;
                          if (p3) result += `-${p3}`;
                          return result;
                        },
                      )}
                    onChangeText={handleChange('phoneNumber')}
                  />
                  <ButtonComponent
                    onPress={()=>{

                      mobileCert(values.phoneNumber)
                      //SendAuthentication(values.phoneNumber);
                    } }
                    style={[buttonStyles.lineBlue, loginStyles.btnSend]}
                    title={t('common:sendingAuthenticationNumber')}
                    textType={[buttonStyles.fontBlue, loginStyles.btnSendTxt]}
                  />
                </View>
                {/* <Text
                  style={[formStyles.textInputComment,textStyles.alertRed]}>
                  {touched.phoneNumber && errors.phoneNumber}
                </Text> */}
                <TextInput
                  style={[formStyles.comTextInput]}
                  placeholder={t('common:pleaseEnterVerification')}
                  keyboardType="numeric"
                  label={'VerificationCode'}
                  value={values.verificationCode}
                  onChangeText={handleChange('verificationCode')}
                />
                {/* <Text
                  style={[formStyles.textInputComment,textStyles.alertRed]}>
                  {touched.verificationCode && errors.verificationCode}
                </Text> */}
              </View>
              <ButtonComponent
                onPress={()=>{
                  console.log(values.email);
                  if (values.email === '') {
                    Alert.alert( 
                      t('common:alert'),
                      t('common:joinFormId'),
                      [
                        {
                          text: 'ok',
                          onPress: () => {},
                          style: 'cancel',
                        },
                      ],
                      {
                        cancelable: false,
                      },
                    );
                    return false;
      
                  }else if(!emailRegex.test(values?.email)){
                    Alert.alert(
                      t('common:alert'),
                      t('common:enterValidEmailType'),
                      [
                        {
                          text: 'ok',
                          onPress: () => {},
                          style: 'cancel',
                        },
                      ],
                      {
                        cancelable: false,
                      },
                    )
                    return false;
                  }else if (values.phoneNumber === '') {
                    Alert.alert( 
                      t('common:alert'),
                      t('common:joinFormMobile'),
                      [
                        {
                          text: 'ok',
                          onPress: () => {},
                          style: 'cancel',
                        },
                      ],
                      {
                        cancelable: false,
                      },
                    );
                    return false;
      
                  }else if(sendingCode === false){
                    Alert.alert(
                      t('common:snsCertErrorTitle'),
                      t('common:sendingAuthenticationNumberButton'),
                      [
                        {
                          text: 'ok',
                          onPress: () => {},
                          style: 'cancel',
                        },
                      ],
                      {
                        cancelable: false,
                      },
                    );
                    return false;
                  }else
                   if(String(authCode?.data?.sms_code) !== String(values.verificationCode)) {
                    Alert.alert(
                      t('common:snsCertErrorTitle'),
                      t('common:snsCertErrorContent2'),
                      [
                        {
                          text: 'ok',
                          onPress: () => {},
                          style: 'cancel',
                        },
                      ],
                      {
                        cancelable: false,
                      },
                    );
                    return false;
                  }
                  handleSubmit()
                
                }}
                style={[
                  buttonStyles.bgBlue,
                  buttonStyles.bgBlue,
                  buttonStyles.btnMt15,
                ]}
                title={t('common:resetPassword')}
                textType={[buttonStyles.fontWhite]}
              />
            </>
          )}
        </Formik>
        
      </View>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
};
export default NewPw;
