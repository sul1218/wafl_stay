import React, {useState, useEffect} from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  Pressable,
  Text,
  ActivityIndicator,
  Dimensions,
  ScrollView,
  FlatList,
  StatusBar,
  Platform,
} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import layoutStyles from '../../../assets/styles/layout';
import buttonStyles from '../../../assets/styles/button';
import formStyles from '../../../assets/styles/form';
import textStyles from '../../../assets/styles/text';
import loginStyles from '../../../assets/styles/login';
// import Text from '../../../components/Inc/TextComponent';
import ButtonComponent from '../../../components/Inc/ButtonComponent';
import {Formik, useFormik} from 'formik';
import {loginCreators} from './redux/login.action';
import {ValidationSchema} from './utils';
import {LANGUAGES} from '../../../config/constants/utilities';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FastImage from 'react-native-fast-image';
import {
  GoogleSignin,
  GoogleSigninButton,
} from '@react-native-google-signin/google-signin';
import {
  KakaoOAuthToken,
  KakaoProfile,
  getProfile as getKakaoProfile,
  login,
  logout,
  unlink,
} from '@react-native-seoul/kakao-login';

import {
  Settings,
  AccessToken,
  AuthenticationToken,
  LoginManager,
} from 'react-native-fbsdk-next';
import axios from 'axios';
import qs from 'qs';
import {BASE_URL} from '../../../config';

import {
  appleAuth,
  AppleButton,
  appleAuthAndroid,
} from '@invertase/react-native-apple-authentication';
import jwtDecode from 'jwt-decode';
import 'react-native-get-random-values';
import {v4 as uuid} from 'uuid';

const SHARE_LINK_CONTENT = {
  contentType: 'link',
  contentUrl: 'https://www.facebook.com/',
};

// Ask for consent first if necessary
// Possibly only do this for iOS if no need to handle a GDPR-type flow
Settings.initializeSDK();

const Login = ({navigation, route}) => {
  const navRoute = route?.params;

  let formInitialValues = {
    user_id: '',
    user_email: '',
    user_pwd: '',
  };
  // console.log('navRoute', navRoute);

  const dispatch = useDispatch();
  const {loginLoading} = useSelector(state => state.loadingStates);
  const {authFailed} = useSelector(state => state.user);
  const [visible, setVisible] = useState(false);
  const {t, i18n} = useTranslation();
  const selectedLanguageCode = i18n.language;
  const [snsState, setSnsState] = useState({
    user_id: '',
    user_email: '',
    user_pwd: '',
  });

  const {IdToken, setIdToken} = useState('');
  useEffect(() => {
    GoogleSignin.configure({
      webClientId: process.env.googleWebClientId,
    });
  }, []);

  const onPressGoogleBtn = async () => {
    await GoogleSignin.hasPlayServices({showPlayServicesUpdateDialog: true});
    const {idToken, user} = await GoogleSignin.signIn();

    if (!idToken) {
      return false;
    }

    const email = user.email;
    const type = 'google';

    // console.log(idToken);
    // console.log(email);
    // console.log(user.id);
    checkSNSID(user.id, email, type, null, null);
  };

  const setLanguage = code => {
    return i18n.changeLanguage(code);
  };
  useEffect(() => {
    dispatch(loginCreators.authenticationFailedState());
  }, []);

  const [token, setToken] = useState('');

  const signInWithKakao = async () => {
    const token: KakaoOAuthToken = await login();
    //console.log('token :', token);
    if (!token) {
      return false;
    }
    setToken(JSON.stringify(token));
  };

  useEffect(() => {
    if (token) {
      getKaProfile();
    }
  }, [token]);

  const getKaProfile = async () => {
    // const profile: KakaoProfile = await getKakaoProfile();
    const profile = await getKakaoProfile();
    if (!profile) {
      return false;
    }
    const email = profile.email;
    const type = 'kakao';

    // console.log('profile.email :', profile.email);
    checkSNSID(profile.id, profile.email, type, null, null);
  };

  function getTimestampInMilliSeconds() {
    return Math.floor(Date.now());
  }

  const checkSNSID = async (id, email, type, familyName, givenName) => {

    // console.log(id, email, type, familyName, givenName);
    let firstChar = type.charAt(0);
    let others = type.slice(1);
    let newStr = firstChar.toUpperCase() + others;
    // const words = email.split('@');

    let data = qs.stringify({
      user_id: id,
      user_email: email,
      sns_ty_cd: type,
      familyName: familyName,
      givenName: givenName
    });

    let config = {
      method: 'post',
      maxBodyLength: Infinity,
      url: `${BASE_URL}/user/auth/snslogin`,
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
        if (data.messageCode === 200) {
          if (data?.data.count === 0) {
            navigation.navigate('Join', {
              id: id,
              email: email,
              type: type,
              pw: newStr,
              familyName: familyName,
              givenName: givenName
            });
          } else {
            const pwd = `${id}_${newStr}`;

            formInitialValues.user_id = id;
            formInitialValues.user_email = email;
            formInitialValues.user_pwd = pwd;
            // console.log('formInitialValues :', formInitialValues);
            setSnsState({
              user_id: id,
              user_email: email,
              user_pwd: pwd,
            });
          }
        }
      })
      .catch(error => {
        console.log(error);
      });
  };

  useEffect(() => {
    if (snsState.user_id) {
      myFormikObject.handleSubmit();
    }
  }, [snsState]);

  const myFormikObject = useFormik({
    // 설정할 초기값
    // initialValues: formInitialValues,
    initialValues: {
      user_id: snsState.user_id,
      user_pwd: snsState.user_pwd,
    },
    // 제출시 처리할 함수. 인자로 value객체를 가져온다.
    onSubmit: values => {
      dispatch(
        loginCreators.loginAction({
          user_id: snsState.user_id,
          user_pwd: snsState.user_pwd,
        }),
      );
    },
  });

  const faceBookLogin = () => {
    LoginManager.logInWithPermissions(['public_profile']).then(
      async result => {
        if (result.isCancelled) {
          Alert.alert('로그인 취소', 'login cancelled');
        } else {
          const accessToken = await getAccressToken();
          const profile = await Profile.getCurrentProfile();
        }
      },
      error => {
        Alert.alert('로그인 실패', error);
      },
    );
  };

  /**
   * You'd technically persist this somewhere for later use.
   */
  let user = null;

  /**
   * Fetches the credential state for the current user, if any, and updates state on completion.
   */
  async function fetchAndUpdateCredentialState(updateCredentialStateForUser) {
    if (user === null) {
      updateCredentialStateForUser('N/A');
    } else {
      const credentialState = await appleAuth.getCredentialStateForUser(user);

      console.log(credentialState === credentialState.State.REVOKED);
      if (credentialState === appleAuth.State.AUTHORIZED) {
        updateCredentialStateForUser('AUTHORIZED');
      } else {
        updateCredentialStateForUser(credentialState);
      }
    }
  }

  /**
   * Starts the Sign In flow.
   */
  async function onAppleButtonPress(updateCredentialStateForUser) {
    console.warn('Beginning Apple Authentication');

    // start a login request
    try {
      const appleAuthRequestResponse = await appleAuth.performRequest({
        requestedOperation: appleAuth.Operation.LOGIN,
        requestedScopes: [appleAuth.Scope.EMAIL, appleAuth.Scope.FULL_NAME],
      });

      // console.log('appleAuthRequestResponse', appleAuthRequestResponse);

      const {
        user: newUser,
        email,
        nonce,
        identityToken,
        realUserStatus /* etc */,
        fullName
      } = appleAuthRequestResponse;

      // console.log('appleAuthRequestResponse :', appleAuthRequestResponse);
      user = newUser;

      fetchAndUpdateCredentialState(updateCredentialStateForUser).catch(error =>
        updateCredentialStateForUser(`Error: ${error.code}`),
      );

      if (identityToken) {
        // e.g. sign in with Firebase Auth using `nonce` & `identityToken`
        // console.log(nonce, identityToken);
        console.log(appleAuthRequestResponse);
        const decoded = jwtDecode(identityToken);
        console.log('decoded :',decoded);
        const {sub, email} = decoded;
        const type = 'apple';
        checkSNSID(sub, email, type, fullName.familyName, fullName.givenName);
      } else {
        // no token - failed sign-in?

        Alert.alert(t('common:loginFail')); //loginFail
      }

      if (realUserStatus === appleAuth.UserStatus.LIKELY_REAL) {
        console.log("I'm a real person!");
      }

      console.warn(`Apple Authentication Completed, ${user}, ${email}`);
    } catch (error) {
      if (error.code === appleAuth.Error.CANCELED) {
        console.warn('User canceled Apple Sign in.');
      } else {
        console.error(error);
      }
    }
  }

  const [credentialStateForUser, updateCredentialStateForUser] = useState(-1);
  useEffect(() => {
    if (!appleAuth.isSupported) return;

    fetchAndUpdateCredentialState(updateCredentialStateForUser).catch(error =>
      updateCredentialStateForUser(`Error: ${error.code}`),
    );
  }, []);

  useEffect(() => {
    if (!appleAuth.isSupported) return;
    return appleAuth.onCredentialRevoked(async () => {
      console.warn('Credential Revoked');
      fetchAndUpdateCredentialState(updateCredentialStateForUser).catch(error =>
        updateCredentialStateForUser(`Error: ${error.code}`),
      );
    });
  }, []);

  async function onAppleButtonPressAnd() {
    // Generate secure, random values for state and nonce
    const rawNonce = uuid();
    const state = uuid();

    // Configure the request
    appleAuthAndroid.configure({
      // The Service ID you registered with Apple
      clientId: 'com.login.android',

      // Return URL added to your Apple dev console. We intercept this redirect, but it must still match
      // the URL you provided to Apple. It can be an empty route on your backend as it's never called.
      redirectUri: 'https://waflstay.awsome-app.kr:4005/api/apple/sign',

      // The type of response requested - code, id_token, or both.
      responseType: appleAuthAndroid.ResponseType.ALL,

      // The amount of user information requested from Apple.
      scope: appleAuthAndroid.Scope.ALL,

      // Random nonce value that will be SHA256 hashed before sending to Apple.
      nonce: rawNonce,

      // Unique state value used to prevent CSRF attacks. A UUID will be generated if nothing is provided.
      state,
    });

    // Open the browser window for user sign in
    const response = await appleAuthAndroid.signIn();

    const {id_token} = response; //id_token
    if (id_token) {
      const decoded = jwtDecode(id_token);

      const {sub, email} = decoded;
      const type = 'apple';
      checkSNSID(sub, email, type, null, null);
    } else {
      Alert.alert(t('common:loginFail')); //loginFail
    }

    //

    // Send the authorization code to your backend for verification
  }

  // if (!appleAuth.isSupported) {
  //   return (
  //     <View style={[styles.container, styles.horizontal]}>
  //       <Text>Apple Authentication is not supported on this device.</Text>
  //     </View>
  //   );
  // }

  if (Platform.OS === 'android') {
    StatusBar.setBackgroundColor('#000');
    // StatusBar.setTranslucent(false);
    StatusBar.setBarStyle('light-content');
  }

  const windowHeight = Dimensions.get('window').height;
  const headerComponent = () => {
    return (
      // <SafeAreaView
      //   style={[
      //     layoutStyles.container,
      //     { width: '100%', alignItems: 'center', height: windowHeight },
      //   ]}>

      <SafeAreaView
        style={[
          layoutStyles.container,
          layoutStyles.containerBlack,
          {height: windowHeight},
        ]}>
        <StatusBar
          translucent={false}
          backgroundColor={'#000'}
          barStyle={'light-content'}
        />
        <View style={[layoutStyles.container, layoutStyles.centerPadding]}>
          <Formik
            initialValues={{
              user_id: '',
              user_pwd: '',
            }}
            onSubmit={(values, {resetForm}) => {
              dispatch(
                loginCreators.loginAction({
                  ...values,
                  nav: navRoute?.nav,
                  title: navRoute?.title,
                }),
              );
              resetForm();
            }}
            validationSchema={ValidationSchema(t)}>
            {({handleChange, values, handleSubmit, errors, touched}) => (
              <>
                <Text style={loginStyles.header}>
                  {t('common:atWafleStay')}
                  {'\n'}
                  {t('common:welcome')}
                </Text>
                <View>
                  <TextInput
                    style={[formStyles.comTextInput]}
                    placeholder={t('common:enterYourEmail')}
                    value={values.user_id}
                    label={'User_Id'}
                    onChangeText={handleChange('user_id')}
                  />
                  <Text
                    style={[formStyles.textInputComment, textStyles.alertRed]}>
                    {touched.user_id && errors.user_id}
                  </Text>
                  <TextInput
                    maxLength={16}
                    secureTextEntry={true}
                    style={[formStyles.comTextInput]}
                    placeholder={t('common:pleaseEnterPassword')}
                    value={values.user_pwd}
                    label={'User_Pwd'}
                    onChangeText={handleChange('user_pwd')}
                  />
                  <Text
                    style={[formStyles.textInputComment, textStyles.alertRed]}>
                    {touched.user_pwd && errors.user_pwd}
                    {authFailed &&
                    !loginLoading &&
                    !errors.user_pwd &&
                    !touched.user_pwd
                      ? t('common:loginFailed')
                      : ''}
                  </Text>
                </View>
                <ButtonComponent
                  onPress={handleSubmit}
                  style={[buttonStyles.bgBlue, loginStyles.btnLogin]}
                  title={
                    loginLoading ? (
                      <ActivityIndicator size="small" color="#ffff" />
                    ) : (
                      t('common:login')
                    )
                  }
                  textType={buttonStyles.fontWhite}
                />
                <ButtonComponent
                  onPress={() => navigation.navigate('NewPw')}
                  title={t('common:resetPassword')}
                  textType={loginStyles.btnPwResetTxt}
                />
                <Text style={loginStyles.comment}>
                  {t('common:loginWithSNS')}
                </Text>
                <View
                  style={[
                    buttonStyles.snsLoginButtons,
                    loginStyles.btnSnsWrap,
                  ]}>
                  <TouchableOpacity
                    style={loginStyles.btnSns}
                    onPress={signInWithKakao}>
                    <FastImage
                      source={require('../../../assets/img/sns_kakao.png')}
                      style={loginStyles.btnSnsIcon}
                    />
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={loginStyles.btnSns}
                    onPress={() => onPressGoogleBtn()}>
                    <FastImage
                      source={require('../../../assets/img/sns_google.png')}
                      style={loginStyles.btnSnsIcon}
                    />
                  </TouchableOpacity>

                  {/* <TouchableOpacity
                  style={loginStyles.btnSns}
                  onPress={() => faceBookLogin()}>
                  <FastImage
                    source={require('../../../assets/img/sns_facebook.png')}
                    style={loginStyles.btnSnsIcon}
                  />
                </TouchableOpacity> */}

                  {appleAuth.isSupported ? (
                    <>
                      <TouchableOpacity
                        style={loginStyles.btnSns}
                        onPress={() =>
                          onAppleButtonPress(updateCredentialStateForUser)
                        }>
                        <FastImage
                          source={require('../../../assets/img/sns_apple.png')}
                          style={loginStyles.btnSnsIcon}
                        />
                      </TouchableOpacity>
                    </>
                  ) : (
                    appleAuthAndroid.isSupported && (
                      <>
                        <TouchableOpacity
                          style={loginStyles.btnSns}
                          onPress={() => onAppleButtonPressAnd()}>
                          <FastImage
                            source={require('../../../assets/img/sns_apple.png')}
                            style={loginStyles.btnSnsIcon}
                          />
                        </TouchableOpacity>
                      </>
                    )
                  )}
                </View>
                <Text style={loginStyles.comment2}>
                  {t('common:notMember')}
                </Text>

                <ButtonComponent
                  onPress={() => navigation.navigate('Join')}
                  title={t('common:joinMemberShip')}
                  style={buttonStyles.lineBlue}
                  textType={buttonStyles.fontBlue}
                />
              </>
            )}
          </Formik>

          <View style={loginStyles.languageChanger}>
            <TouchableOpacity
              activeOpacity={0.6}
              onPress={() => {
                setVisible(!visible);
              }}
              style={{
                flexDirection: 'row',
                marginTop: 10,
                justifyContent: 'flex-end',
              }}>
              <Text style={{fontSize: 16, color: '#0d0d0f'}}>
                {selectedLanguageCode === 'en'
                  ? t('common:english')
                  : t('common:korean')}
              </Text>
              {visible ? (
                <AntDesign name="up" size={20} color="#2c40ff" />
              ) : (
                <AntDesign name="down" size={20} color="#2c40ff" />
              )}
            </TouchableOpacity>

            {visible ? (
              <View style={{width: '100%', alignItems: 'flex-end'}}>
                {LANGUAGES(t).map(language => {
                  const selectedLanguage =
                    language.code === selectedLanguageCode;

                  return (
                    <Pressable
                      disabled={selectedLanguage}
                      onPress={() => {
                        setVisible(false);
                        setLanguage(language.code);
                      }}
                      key={language.code}>
                      <Text
                        style={{
                          fontSize: 16,
                          marginRight: 20,
                          color:
                            selectedLanguageCode === language.code
                              ? 'grey'
                              : '#0d0d0f',
                        }}>
                        {language.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            ) : (
              <View style={{width: '40%', height: 38}}></View>
            )}
          </View>
        </View>
      </SafeAreaView>
    );
  };
  return (
    <>
      <FlatList
        data={[]}
        renderItem={null}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={headerComponent}
      />
    </>
  );
};
export default Login;
