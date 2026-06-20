import React, {useState, useEffect} from 'react';
import {
  View,
  ScrollView,
  SafeAreaView,
  ActivityIndicator,
  Alert,
  TextInput,
  StatusBar,
  Platform
} from 'react-native';
import layoutStyles from '../../../assets/styles/layout';
import buttonStyles from '../../../assets/styles/button';
import formStyles from '../../../assets/styles/form';
import textStyles from '../../../assets/styles/text';
import loginStyles from '../../../assets/styles/login';
import Text from '../../../components/Inc/TextComponent';
import Header from '../../../components/Inc/HeaderComponent';
import ButtonComponent from '../../../components/Inc/ButtonComponent';
import {Formik} from 'formik';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import {ValidationSchemaForSignUp, ValidationSchemaForSignUpSNS} from './utils';
import {joinCreators} from './redux/join.action';
import Agree from '../../../components/Inc/AgreeComponent';
import ModalComponent from '../../../components/Inc/Modal';
import EmailModal from './components/emailModal';

const showAlert = (t, val, val2) => {
  if (val !== val2) {
    Alert.alert(
      t('common:verifyPassword'),
      t('common:passwordDoNotMatch'),
      [
        {
          text: t('common:OK'),
          onPress: () => {},
          style: 'cancel',
        },
      ],
      {
        cancelable: true,
        onDismiss: () => {},
      },
    );
  } else {
    Alert.alert(
      t('common:emailId'),
      t('common:checkForEmailPrivacyAndTermsConditions'),
      [
        {
          text: t('common:OK'),
          onPress: () => {},
          style: 'cancel',
        },
      ],
      {
        cancelable: true,
        onDismiss: () => {},
      },
    );
  }
};

const korean = /[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/;
const english = /^[a-z|A-Z]+$/;

const Join = ({navigation, route}) => {
  const param = route?.params;

  console.log('param :', param);
  // const words = param?.email ? param?.email.split('@') : ``;
  const [modalVisible, setModalVisible] = useState(false);
  const [modalVisiblePrivate, setModalVisiblePrivate] = useState(false);
  const [modalVisibleMarketing, setModalVisibleMarketing] = useState(false);
  const [checkDuplicate, setCheckDuplicate] = useState(false);
  const [sendingCode, setSendingCode] = useState(false);
  const [checkboxes, setCheckboxes] = useState({
    isCheckedAll: false,
    isCheckedOne: false,
    isCheckedTwo: false,
    isCheckedThree: false,
  });

  useEffect(() => {
    if (param?.email) {
      setCheckDuplicate(true);
    }
  }, [param]);

  const {t} = useTranslation();
  const dispatch = useDispatch();
  const {authCode} = useSelector(state => state.join);
  const {joinLoading} = useSelector(state => state.loadingStates);

  const fnOpenModal = () => {
    setModalVisible(true);
  };
  const fnOpenModalPrivate = () => {
    setModalVisiblePrivate(true);
  };
  const fnOpenModalMarketing = () => {
    setModalVisibleMarketing(true);
  };

  const CheckDuplicate = value => {
    dispatch(joinCreators.duplicate(value));
  };

  const SendAuthentication = value => {
    dispatch(joinCreators.sendCode(value));
  };

  const handleEmail = () => {
    setCheckDuplicate(false);
    dispatch(joinCreators.clearDuplicate());
  };

  const handlePhoneNumber = () => {
    setSendingCode(false);
  };
  const handleCheckAllClick = () => {
    const {isCheckedAll} = checkboxes;
    const updatedCheckboxes = {
      ...checkboxes,
      isCheckedAll: !isCheckedAll,
      isCheckedOne: !isCheckedAll,
      isCheckedTwo: !isCheckedAll,
      isCheckedThree: !isCheckedAll,
    };
    setCheckboxes(updatedCheckboxes);
  };

  const handleCheckboxClick = checkboxName => {
    setCheckboxes(prevCheckboxes => ({
      ...prevCheckboxes,
      [checkboxName]: !prevCheckboxes[checkboxName],
    }));
  };

  const mobileCert = mobile_no => {
    setSendingCode(true);
    const val = SendAuthentication(mobile_no);
  };
  const phoneNumberRegex = /^[0-9]{3}-[0-9]{4}-[0-9]{4}$/;
  const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
  const KoreaRegex = /^[ㄱ-ㅎ|가-힣]+$/;
  const EngRegex = /^[a-z|A-Z]+$/;
  const PwRegex = /^(?=.*[a-zA-Z])(?=.*[!@#$%^*+=-])(?=.*[0-9]).{8,16}$/;

  

  console.log('param?.type :', param?.type);
  if(Platform.OS === 'android'){
    StatusBar.setBackgroundColor("#000");
    // StatusBar.setTranslucent(false);
    StatusBar.setBarStyle("light-content");
  }

  

  return (
    <SafeAreaView style={[layoutStyles.container, layoutStyles.containerBlack]}>
      <StatusBar translucent={false} backgroundColor={"#000"} barStyle={"light-content"}/>
      <View style={layoutStyles.container}>
        <Header title={t('common:enterMemberInformation')} />
        <ScrollView style={[layoutStyles.centerH]}>
          <Formik
            initialValues={{
              user_id: param?.id ? param?.id : '',
              user_pwd: param?.type ? `${param?.id}_${param?.pw}` : '',
              confirmPassword: param?.type ? `${param?.id}_${param?.pw}` : '',
              user_email: param?.email ? param?.email : '',
              user_mobile: '',
              join_ty_cd: param?.type ? 'S' : 'N',
              native_name: param?.familyName ? `${param?.familyName}${param?.givenName}` : '',
              first_name: english.test(param?.givenName) ? param?.givenName:'',
              last_name: english.test(param?.familyName) ? param?.familyName:'',
              sns_ty_cd: param?.type ? param?.type : '',
              agreement: {
                terms: false,
                privacy: false,
                advertisement: false,
              },
              code: '',
            }}
            onSubmit={(values, {resetForm}) => {
              if(param?.type === undefined && !emailRegex.test(values?.user_id)){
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
              }else
              if (param?.type === undefined && values.user_id === '') {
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

              }else if(param?.type === undefined && checkDuplicate === false){
                Alert.alert( 
                  t('common:alert'),
                  t('common:joinFormIdChk'),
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

              }else if (param?.type === undefined && values.user_pwd === '') {
                Alert.alert(
                  t('common:alert'),
                  t('common:joinFormPw'),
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

              }else if (param?.type === undefined && !PwRegex.test(values.user_pwd)) {
                Alert.alert(
                  t('common:alert'),
                  t('common:joinFormPwReg'),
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
              else if (param?.type === undefined && values.confirmPassword === '') {
                Alert.alert(
                  t('common:alert'),
                  t('common:joinFormPw'),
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
              else if (param?.type === undefined && values.confirmPassword !== values.user_pwd) {
                Alert.alert(
                  t('common:alert'),
                  t('common:joinFormPwChk'),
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

              }else if (values.user_mobile === '') {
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
                  t('common:alert'),
                  t('common:snsCert'),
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

              }else if (String(authCode.data.sms_code) !== String(values.code)) {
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
              }else if (values.native_name === '') {
                Alert.alert(
                  t('common:alert'),
                  t('common:joinFormNativeName'),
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
              // else if(!KoreaRegex.test(values.native_name)){
              //   Alert.alert(
              //     t('common:alert'),
              //     t('common:joinFormKorea'),
              //     [
              //       {
              //         text: 'ok',
              //         onPress: () => {},
              //         style: 'cancel',
              //       },
              //     ],
              //     {
              //       cancelable: false,
              //     },
              //   );
              //   return false;
              // }
              else if (values.first_name === '') {
                Alert.alert(
                  t('common:alert'),
                  t('common:joinFormFirsttName'),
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

              }else if(!EngRegex.test(values.first_name)){
                Alert.alert(
                  t('common:alert'),
                  t('common:joinFormEnglishFirstName'),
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
              }else if (values?.last_name === '') {
                Alert.alert(
                  t('common:alert'),
                  t('common:joinFormLastName'),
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

              }else if(!EngRegex.test(values?.last_name)){
                Alert.alert(
                  t('common:alert'),
                  t('common:joinFormEnglishLastName'),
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
              }else if (values.code === '') {
                Alert.alert(
                  t('common:snsCertErrorTitle'),
                  t('common:snsCertErrorContent1'),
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
              }else if(!checkboxes.isCheckedOne){
                Alert.alert(
                  t('common:alert'),
                  t('common:joinFormTerms'),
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
              }else if(!checkboxes.isCheckedTwo){
                Alert.alert(
                  t('common:alert'),
                  t('common:joinFormPrivacy'),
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

              const updatedValues = {
                ...values,
                agreement: {
                  ...values.agreement,
                  terms: checkboxes.isCheckedOne,
                  privacy: checkboxes.isCheckedTwo,
                  advertisement: checkboxes.isCheckedThree,
                },
              };
              dispatch(joinCreators.userSignUp({updatedValues}));
              resetForm();
            }}
            
            >
            {({handleChange, values, handleSubmit, errors, touched}) => (
              <View style={loginStyles.pageBottom}>
                <TextInput
                  style={formStyles.inputDisplayNone}
                  value={values.sns_ty_cd}
                  label={'Sns_ty_cd'}
                />
                {param?.type === 'kakao' || param?.type === 'google' || param?.type === 'apple' ? (
                  <TextInput
                    style={formStyles.inputDisplayNone}
                    value={values.user_id}
                    label={'User_Id'}
                  />
                ) : (
                  <View style={formStyles.inputBox}>
                    <Text style={formStyles.comTextLabel}>
                      {t('common:emailId')}
                    </Text>
                    <View
                      style={[
                        buttonStyles.snsLoginButtons,
                        buttonStyles.wrapSpace,
                      ]}>
                      <TextInput
                        style={[
                          formStyles.comTextInput,
                          formStyles.wrapTextInputEmail,
                        ]}
                        onFocus={handleEmail}
                        placeholder={t('common:pleaseInclude')}
                        value={values.user_id}
                        label={'User_Id'}
                        onChangeText={handleChange('user_id')}
                        editable={
                          param?.type === 'kakao' || param?.type === 'google'
                            ? false
                            : true
                        }
                      />
                      <ButtonComponent
                        style={[buttonStyles.lineBlue, loginStyles.btnSend]}
                        onPress={() => {
                          values.user_id === ''
                            ? Alert.alert(
                                t('common:alert'),
                                t('common:enterEmail'),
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
                            : !emailRegex.test(values?.user_id)
                            ? Alert.alert(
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
                            : (setCheckDuplicate(true),
                              CheckDuplicate(values.user_id),
                              setModalVisible(true));
                        }}
                        title={t('common:duplicateCheck')}
                        textType={[buttonStyles.fontBlue, loginStyles.btnSendTxt]}
                      />
                    </View>
                    {/* <Text
                        style={[formStyles.textInputComment, textStyles.alertRed]}>
                        {touched.user_id || errors.user_id
                          ? touched.user_id && errors.user_id
                          : ''}
                        {checkDuplicate && values.user_id != ''
                          ? duplicateId === 200
                            ? 'Email available'
                            : duplicateId === 409
                              ? 'Email already used by other account'
                              : ''
                          : ''}
                      </Text> */}
                    <Text style={[formStyles.textInputComment]}>
                      {touched.user_id || errors.user_id
                        ? touched.user_id && errors.user_id
                        : ''}
                    </Text>
                  </View>
                )}

                <View
                  style={
                    param?.type === 'kakao' || param?.type === 'google' || param?.type === 'apple'
                      ? formStyles.inputDisplayNone
                      : formStyles.inputBox
                  }>
                  <Text style={formStyles.comTextLabel}>
                    {t('common:password')}
                  </Text>
                  <TextInput
                    maxLength={16}
                    style={[formStyles.comTextInput]}
                    placeholder={t('common:digitsNumbersIncluding')}
                    label={'User_Pwd'}
                    secureTextEntry={true}
                    onChangeText={handleChange('user_pwd')}
                    value={values.user_pwd}
                  />
                  <Text
                    style={[formStyles.textInputComment, textStyles.alertRed]}>
                    {touched.user_pwd && errors.user_pwd}
                  </Text>
                  <TextInput
                    style={[formStyles.comTextInput]}
                    placeholder={t('common:pleaseEnterPasswordAgain')}
                    value={values.confirmPassword}
                    secureTextEntry={true}
                    label={'ConfirmPassword'}
                    onChangeText={handleChange('confirmPassword')}
                    maxLength={16}
                    minLength={8}
                  />
                  <Text
                    style={[formStyles.textInputComment, textStyles.alertRed]}>
                    {touched.confirmPassword && errors.confirmPassword}
                  </Text>
                </View>
                <View style={formStyles.inputBox}>
                  <Text style={formStyles.comTextLabel}>
                    {t('common:phoneNumber')}
                  </Text>
                  <View
                    style={[
                      buttonStyles.snsLoginButtons,
                      buttonStyles.wrapSpace,
                    ]}>
                    <TextInput
                      style={[formStyles.comTextInput, formStyles.wrapTextInput]}
                      placeholder="010-2323-2222"
                      maxLength={13}
                      onFocus={handlePhoneNumber}
                      keyboardType="numeric"
                      label={'User_Mobile'}
                      onChangeText={handleChange('user_mobile')}
                      value={values.user_mobile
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
                    />
                    <ButtonComponent
                      style={[buttonStyles.lineBlue, loginStyles.btnSend]}
                      onPress={() => {
                        if (values.user_mobile === '') {
                          Alert.alert(
                            t('common:alert'),
                            t('common:enterPhoneNumber'),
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
                        } else if (!phoneNumberRegex.test(values.user_mobile)) {
                          Alert.alert(
                            t('common:alert'),
                            t('common:wrongMobileFormat'),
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
                        } else {
                          mobileCert(values.user_mobile);
                        }
                      }}
                      title={t('common:sendingAuthenticationNumber')}
                      textType={[buttonStyles.fontBlue, loginStyles.btnSendTxt]}
                    />
                  </View>
                  <Text
                    style={[formStyles.textInputComment, textStyles.alertRed]}>
                    {touched.user_mobile || errors.user_mobile
                      ? touched.user_mobile && errors.user_mobile
                      : sendingCode && values.user_mobile != ''
                      ? authCode?.messageCode === 200
                        ? 'Code is send through message'
                        : ''
                      : ''}
                  </Text>
                  {authCode?.messageCode === 200 ? (
                    <TextInput
                      style={[formStyles.comTextInput, formStyles.wrapTextInput]}
                      value={values.code}
                      keyboardType="numeric"
                      onChangeText={handleChange('code')}
                      placeholder={t('common:snsCert')}
                    />
                  ) : (
                    ``
                  )}
                  <TextInput
                    style={[formStyles.comTextInput, formStyles.inputDisplayNone]}
                    placeholder={t('common:pleaseEnterVerification')}
                    value={values.join_ty_cd}
                    keyboardType="numeric"
                    label={'Join_Ty_Cd'}
                    onChangeText={handleChange('join_ty_cd')}
                    editable={false}
                  />
                  <Text
                    style={[formStyles.textInputComment, textStyles.alertRed]}>
                    {touched.join_ty_cd && errors.join_ty_cd}
                  </Text>
                </View>
                <View style={formStyles.inputBox}>
                  <Text style={formStyles.comTextLabel}>
                    {t('common:nativeName')}
                  </Text>
                  <View
                    style={[
                      buttonStyles.snsLoginButtons,
                      buttonStyles.wrapSpace,
                    ]}>
                    <TextInput
                      style={[formStyles.comTextInput, buttonStyles.btn2]}
                      placeholder={t('common:nativeName')}
                      value={values.native_name}
                      label={'Native_name'}
                      onChangeText={handleChange('native_name')}
                    />

                    {/* <TextInput
                      style={[formStyles.comTextInput, buttonStyles.btn2]}
                      placeholder={t('common:lastName')}
                      value={values?.last_name}
                      label={'Last_Name'}
                      onChangeText={handleChange('last_name')}
                    /> */}
                  </View>
                  <Text
                    style={[formStyles.textInputComment, textStyles.alertRed]}>
                    {touched.native_name && errors.native_name}
                  </Text>
                  {/* <Text
                    style={[formStyles.textInputComment, textStyles.alertRed]}>
                    {touched.first_name && errors.first_name}
                  </Text> */}
                </View>
                <View style={formStyles.inputBox}>
                  <Text style={formStyles.comTextLabel}>
                    {t('common:englishName')}
                  </Text>
                  <View
                    style={[
                      buttonStyles.snsLoginButtons,
                      buttonStyles.wrapSpace,
                    ]}>
                    <TextInput
                      style={[formStyles.comTextInput, buttonStyles.btn2]}
                      placeholder={t('common:firstName')}
                      value={values.first_name}
                      label={'First_Name'}
                      onChangeText={handleChange('first_name')}
                    />
                    <TextInput
                      style={[formStyles.comTextInput, buttonStyles.btn2]}
                      placeholder={t('common:lastName')}
                      value={values?.last_name}
                      label={'Last_Name'}
                      onChangeText={handleChange('last_name')}
                    />
                  </View>
                  <Text
                    style={[formStyles.textInputComment, textStyles.alertRed]}>
                    {touched.first_name && errors.first_name} {'\n'}
                    {touched.last_name && errors?.last_name}
                  </Text>
                </View>
                {/* 동의부분 */}
                <View style={{marginLeft: 10}}>
                  <Agree
                    type="all"
                    allCheck={true}
                    handleCheckboxClick={index => handleCheckboxClick(index)}
                    handleCheckAllClick={handleCheckAllClick}
                    checkboxes={checkboxes}
                  />
                </View>
                {/* ! 약관 */}
                <ButtonComponent
                  onPress={() => {
                    handleSubmit()
                  }}
                  style={[buttonStyles.bgBlue, buttonStyles.btnMt15]}
                  title={
                    joinLoading ? (
                      <ActivityIndicator size="small" color="#ffff" />
                    ) : (
                      t('common:registrationCompleted')
                    )
                  }
                  textType={[buttonStyles.fontWhite]}
                />
              </View>
            )}
          </Formik>
        </ScrollView>
        <ModalComponent
          modalVisible={modalVisible}
          setModalVisible={setModalVisible}
          // onClose={() => setModalVisible(false)}
        >
          <EmailModal setModalVisible={setModalVisible} />
        </ModalComponent>
      </View>
    </SafeAreaView>
  );
};
export default Join;
