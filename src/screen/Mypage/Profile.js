import React, {useState, useEffect, useId} from 'react';
import {
  View,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
  PermissionsAndroid,
  Platform,
  Alert,
  Image,
  StatusBar,
} from 'react-native';
import layoutStyles from '../../assets/styles/layout';
import formStyles from '../../assets/styles/form';
import buttonStyles from '../../assets/styles/button';
import loginStyles from '../../assets/styles/login';
import textStyles from '../../assets/styles/text';
import menuStyles from '../../assets/styles/menu';
import myStyles from '../../assets/styles/mypage';
import {useFormik, Formik} from 'formik';
import Header from '../../components/Inc/HeaderComponent';
import Text from '../../components/Inc/TextComponent';
import ModalComponent from '../../components/Inc/Modal';
import ButtonComponent from '../../components/Inc/ButtonComponent';
import Agree from '../../components/Inc/AgreeComponent';
import NewPwComponent from './_NewPw';
import {ValidationSchemaUserInfo} from './utils';
import {useTranslation} from 'react-i18next';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import {useSelector, useDispatch} from 'react-redux';
import {BASE_URL} from '../../config';
import axios from 'axios';
import qs from 'qs';
import {loginCreators} from '../Member/Login/redux/login.action';
import FastImage from 'react-native-fast-image';
import mime from 'mime';

const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
const KoreaRegex = /^[ㄱ-ㅎ|가-힣]+$/;
const EngRegex = /^[a-z|A-Z]+$/;

const Profile = ({navigation, route}) => {
  const {t} = useTranslation();
  const [modalVisible, setModalVisible] = useState(false);
  const [modalVisible2, setModalVisible2] = useState(false);
  const [checkboxes, setCheckboxes] = useState({
    isCheckedAll: false,
    isCheckedOne: false,
    isCheckedTwo: false,
    isCheckedThree: false,
  });

  const {loginUser, userDetails, authCode} = useSelector(state => state.user);

  const dispatch = useDispatch();
  useEffect(() => {
    loginUser?.accessToken ? dispatch(loginCreators.userInfo()) : null;
  }, [loginUser]);

  const [profillFileSeq, setProfillFileSeq] = useState('');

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
  const fnOpenModal = () => {
    setModalVisible(true);
  };
  const fnOpenModal2 = () => {
    setModalVisible2(true);
  };

  function getTimestampInMilliSeconds() {
    return Math.floor(Date.now());
  }

  const openGallery = async () => {
    try {
      const result = await launchImageLibrary();
      setModalVisible2(false);
      if (result.didCancel) {
        return null;
      }

      console.log(result);
      const imageUri = result?.assets?.[0]?.uri;
      let imgSize = result?.assets[0]?.fileSize;

      console.log(imgSize);

      let maxSize = 10 * 1024 * 1024;
      console.log(maxSize);
      if (imgSize > maxSize) {
        console.log('용량이 큼!!!');
        return;
      }
      const newImageUri = 'file:///' + imageUri.split('file:/').join('');

      const formData = new FormData();
      formData.append('upload_ty', 'profile_img');
      formData.append('file', {
        uri: imageUri,
        type: mime.getType(newImageUri),
        name: newImageUri.split('/').pop() || 'image.jpg',
      });

      const serverURL = `${BASE_URL}/upload/image`; // 예시 URL
      const config = {
        headers: {
          'x-ncp-apigw-timestamp': `${getTimestampInMilliSeconds()}`,
          'Content-Type': 'multipart/form-data',
        },
      };

      console.log(mime.getType(newImageUri));
      console.log(formData);
      const ExtChk = fnFileChk(newImageUri.split('/').pop());

      if (ExtChk) {
        await axios
          .post(serverURL, formData, config)
          .then(response => {
            console.log('response.data 11111:', response.data);
            if (response.data.messageCode === 200) {
              //response.data.data[0].up_file_seq up_file_seq
              setProfillFileSeq(response.data.data[0]?.up_file_seq);
            }
          })
          .catch(error => {
            console.log('error 1 :', error);
            Alert.alert(t('common:uploadFail'));
          });
      }
    } catch (e) {
      console.log(e);
    }
  };

  const openCamera = async () => {
    try {
      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.requestMultiple([
          PermissionsAndroid.PERMISSIONS.CAMERA,
        ]).then(result => {
          if (result['android.permission.CAMERA'] === 'granted') {
            console.log('모든 권한 획득', PermissionsAndroid.RESULTS.GRANTED);
            return result['android.permission.CAMERA'];
          } else {
            console.log('거절된 권한있음', PermissionsAndroid.RESULTS.GRANTED);
            return result['android.permission.CAMERA'];
          }
        });
        console.log(granted);
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          setModalVisible2(false);
          console.log('You can use the camera');
          launchCamera({}, response => {
            if (response.didCancel) {
              // window.console.log('User cancelled image picker');
            } else if (response.error) {
              // window.console.log('ImagePicker Error: ', res.error);
            } else if (response.customButton) {
              // window.console.log('User tapped custom button: ', response.customButton);
            } else {
              setModalVisible2(false);
              // console.log(response);

              const imageUri = response?.assets?.[0]?.uri;
              const newImageUri =
                'file:///' + imageUri.split('file:/').join('');

              const formData = new FormData();
              formData.append('upload_ty', 'profile_img');
              formData.append('file', {
                uri: imageUri,
                type: mime.getType(newImageUri),
                name: newImageUri.split('/').pop() || 'image.jpg',
              });

              const serverURL = `${BASE_URL}/upload/image`; // 예시 URL
              const config = {
                headers: {
                  'x-ncp-apigw-timestamp': `${getTimestampInMilliSeconds()}`,
                  'Content-Type': 'multipart/form-data',
                },
              };

              axios
                .post(serverURL, formData, config)
                .then(response => {
                  console.log(response.data);
                  if (response.data.messageCode === 200) {
                    //response.data.data[0].up_file_seq up_file_seq
                    setProfillFileSeq(response.data.data[0]?.up_file_seq);
                  }
                })
                .catch(error => {
                  console.log(error);
                });
            }
          });
        } else {
          console.log('Camera permission denied');
        }
      } else {
        launchCamera({}, result => {
          if (result.didCancel) {
            // window.console.log('User cancelled image picker');
          } else if (result.error) {
            // window.console.log('ImagePicker Error: ', res.error);
          } else if (result.customButton) {
            // window.console.log('User tapped custom button: ', response.customButton);
          } else {
            setModalVisible2(false);
            console.log(result);

            const imageUri = result?.assets?.[0]?.uri;
            let imgSize = result?.assets[0]?.fileSize;

            console.log(imgSize);

            let maxSize = 10 * 1024 * 1024;
            console.log(maxSize);
            if (imgSize > maxSize) {
              console.log('용량이 큼!!!');
              return;
            }
            const newImageUri = 'file:///' + imageUri.split('file:/').join('');

            const formData = new FormData();
            formData.append('upload_ty', 'profile_img');
            formData.append('file', {
              uri: imageUri,
              type: mime.getType(newImageUri),
              name: newImageUri.split('/').pop() || 'image.jpg',
            });

            const serverURL = `${BASE_URL}/upload/image`; // 예시 URL
            const config = {
              headers: {
                'x-ncp-apigw-timestamp': `${getTimestampInMilliSeconds()}`,
                'Content-Type': 'multipart/form-data',
              },
            };

            console.log(mime.getType(newImageUri));
            console.log(formData);

            axios
              .post(serverURL, formData, config)
              .then(response => {
                console.log(response.data);
                if (response.data.messageCode === 200) {
                  //response.data.data[0].up_file_seq up_file_seq
                  setProfillFileSeq(response.data.data[0]?.up_file_seq);
                }
              })
              .catch(error => {
                console.log('error 1 :', error);
              });
          }
        });
      }
    } catch (err) {
      console.warn(err);
    }
  };
  const [checkboxState, setCheckboxState] = React.useState(false);

  useEffect(() => {
    if (profillFileSeq) {
      modifyImg();
    }
  }, [profillFileSeq]);

  const modifyImg = () => {
    let data = qs.stringify({
      profile_img: profillFileSeq,
    });

    var config = {
      method: 'put',
      maxBodyLength: Infinity,
      url: `${BASE_URL}/user/modify/profil`,
      headers: {
        Authorization: `Bearer ${loginUser.accessToken}`,
      },
      data: data,
    };

    axios(config)
      .then(function (response) {
        const {messageCode, messageString} = response.data;
        if (messageCode === 200) {
          if (messageString === 'SUCCESS') {
            Alert.alert(t('common:editUserInfo'));
          }
        }
      })
      .catch(function (error) {
        console.log('error2: ', error);
      });
  };

  const fnFileChk = file => {
    const fileExt = file.slice(file.indexOf('.') + 1).toLowerCase();
    if (
      fileExt != 'jpg' &&
      fileExt != 'png' &&
      fileExt != 'jpeg' &&
      fileExt != 'gif' &&
      fileExt != 'bmp'
    ) {
      Alert.alert(t('common:uploadable'));
      return false;
    }
    return true;
  };

  if (Platform.OS === 'android') {
    StatusBar.setBackgroundColor('#000');
    // StatusBar.setTranslucent(false);
    StatusBar.setBarStyle('light-content');
  }

  const getCode = (value) => {
    dispatch(loginCreators.sendCode2(value));
  }

  return (
    <SafeAreaView style={[layoutStyles.container, layoutStyles.containerBlack]}>
      <StatusBar
        translucent={false}
        backgroundColor={'#000'}
        barStyle={'light-content'}
      />
      <View style={layoutStyles.container}>
        <Header title={t('common:editMyInformation')} />
        <ScrollView>
          {userDetails?.user_id ? (
            <>
              <Formik
                initialValues={{
                  user_mobile: '',
                  sendAuthentication: false,
                  sendAuthentication_number: '',
                  user_name: userDetails?.user_name,
                  last_name: userDetails?.last_name,
                  first_name: userDetails?.first_name,
                  user_email: userDetails?.user_email,
                }}
                onSubmit={values => {
                  if (values.user_name === '') {
                    //joinFormNativeName
                    Alert.alert(t('common:joinFormNativeName'));
                    return false;
                  } else if (values?.last_name === '') {
                    Alert.alert(t('common:joinFormEnglishLastName'));
                    return false;
                  } else if (values.first_name === '') {
                    Alert.alert(t('common:joinFormEnglishFirstName'));
                    return false;
                  }

                  // if (!KoreaRegex.test(values.user_name)) {
                  //   Alert.alert(
                  //     t('common:joinFormKorea'),
                  //     [
                  //       {
                  //         text: 'ok',
                  //         onPress: () => { },
                  //         style: 'cancel',
                  //       },
                  //     ],
                  //     {
                  //       cancelable: false,
                  //     },
                  //   );
                  //   return false;
                  // }
                  else if (!EngRegex.test(values.first_name)) {
                    Alert.alert(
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
                  } else if (!EngRegex.test(values?.last_name)) {
                    Alert.alert(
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
                  }

                  if (
                    checkboxes.isCheckedOne === false ||
                    checkboxes.isCheckedTwo === false ||
                    checkboxes.isCheckedThree === false
                  ) {
                    Alert.alert(t('common:joinFormTerms'));
                    return false;
                  }

                  if (values.sendAuthentication) {
                    if (!values?.user_mobile) {
                      Alert.alert(t('common:pleaseEnterYourMobileNumber2'));
                      return false;
                    }
                    // else if (!values.sendAuthentication) {
                    //   Alert.alert(t('common:sendingAuthenticationNumberButton'));
                    //   return false;
                    // }
                    else if (values?.sendAuthentication_number === '') {
                      Alert.alert(t('common:pleaseEnterVerification'));
                      return false;
                    } else if (
                      String(authCode?.data?.sms_code) !==
                      String(values?.sendAuthentication_number)
                    ) {
                      console.log(String(authCode?.data?.sms_code));
                      console.log(values);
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

                    let data = qs.stringify({
                      user_mobile: !values?.user_mobile
                        ? userDetails?.user_mobile
                        : values?.user_mobile,
                    });

                    var config = {
                      method: 'put',
                      maxBodyLength: Infinity,
                      url: `${BASE_URL}/user/modify/mobile`,
                      headers: {
                        Authorization: `Bearer ${loginUser.accessToken}`,
                      },
                      data: data,
                    };

                    axios(config)
                      .then(function (response) {
                        const {messageCode, messageString} = response.data;
                        if (messageCode === 200) {
                          if (messageString === 'SUCCESS') {
                            // Alert.alert(t('common:editUserInfo'));
                            // setFieldValue('user_mobile', '');
                            // setFieldValue('sendAuthentication', false);
                            // setFieldValue('sendAuthentication_number', '');
                          }
                        }
                      })
                      .catch(function (error) {
                        console.log(error);
                      });
                  }

                  let data = qs.stringify({
                    first_name: values.first_name,
                    last_name: values?.last_name,
                    native_name: values.user_name,
                  });

                  var config = {
                    method: 'put',
                    maxBodyLength: Infinity,
                    url: `${BASE_URL}/user/modify/name`,
                    headers: {
                      Authorization: `Bearer ${loginUser.accessToken}`,
                    },
                    data: data,
                  };

                  axios(config)
                    .then(function (response) {
                      const {messageCode, messageString} = response.data;
                      if (messageCode === 200) {
                        if (messageString === 'SUCCESS') {
                          Alert.alert(
                            t('common:Confirm'),
                            t('common:editUserInfo'),
                            [
                              {
                                text: t('common:Confirm'),
                                onPress: () => navigation.goBack(),
                              },
                            ],
                            {cancelable: false},
                          );
                          // Alert.alert(t('common:editUserInfo'));
                          // setFieldValue('user_mobile', '');
                          // setFieldValue('sendAuthentication', false);
                          // setFieldValue('sendAuthentication_number', '');
                        }
                      }
                    })
                    .catch(function (error) {
                      console.log(error);
                    });
                }}
                //validationSchema={ValidationSchemaUserInfo(t)}
              >
                {({
                  handleChange,
                  values,
                  handleSubmit,
                  setFieldValue,
                  errors,
                  touched,
                }) => (
                  <>
                    <View
                      style={[
                        layoutStyles.centerPadding,
                        layoutStyles.pageBottom,
                      ]}>
                      {/** image */}
                      <View style={formStyles.inputBox}>
                        <Text style={formStyles.comTextLabel}>
                          {t('common:editProfileImage')}
                        </Text>
                        <View style={[layoutStyles.flexRowCenter]}>
                          <View style={formStyles.addFile}>
                            {/*thumbnail*/}
                            {userDetails?.user_id ? (
                              <FastImage
                                source={
                                  profillFileSeq
                                    ? {
                                        uri: `${BASE_URL}/upload/viewer/${profillFileSeq}`,
                                      }
                                    : userDetails?.profile_img
                                    ? {uri: `${userDetails?.profile_img}`}
                                    : require('../../assets/img/img_profile01.png')
                                }
                                style={formStyles.imgProfileThumb}
                              />
                            ) : null}

                            {/*button delete*/}
                            <View style={formStyles.btnCamera}>
                              <TouchableOpacity onPress={fnOpenModal2}>
                                <FastImage
                                  source={require('../../assets/img/icon_camera_blue.png')}
                                  style={formStyles.iconCamera}
                                />
                              </TouchableOpacity>
                            </View>
                          </View>
                        </View>
                      </View>
                      {/** id */}
                      <View style={formStyles.inputBox}>
                        <Text style={formStyles.comTextLabel}>
                          {t('common:emailId')}
                        </Text>
                        <Text
                          style={[
                            formStyles.comTextLabel,
                            textStyles.blue,
                            layoutStyles.mgTop10,
                          ]}>
                          {userDetails?.user_email}
                        </Text>
                      </View>
                      {/** password */}

                      {userDetails?.sns_ty_cd !== 'kakao' &&
                      userDetails?.sns_ty_cd !== 'google' &&
                      userDetails?.sns_ty_cd !== 'facebook' ? (
                        <View style={formStyles.inputBox}>
                          <Text style={formStyles.comTextLabel}>
                            {t('common:password')}
                          </Text>
                          <ButtonComponent
                            onPress={fnOpenModal}
                            title={t('common:changePassword')}
                            style={[buttonStyles.bgBlue, layoutStyles.mgTop10]}
                            textType={[
                              buttonStyles.fontWhite,
                              buttonStyles.font15,
                            ]}
                          />
                        </View>
                      ) : null}

                      {/** phonenumber */}
                      <View
                        style={[formStyles.inputBox, layoutStyles.boardTop24]}>
                        <Text style={formStyles.comTextLabel}>
                          {t('common:phoneNumber')}
                        </Text>
                        <View
                          style={[buttonStyles.wrap, buttonStyles.wrapSpace]}>
                          <TextInput
                            style={[
                              formStyles.comTextInput,
                              formStyles.wrapTextInput,
                            ]}
                            placeholder={'010-2323-2222'}
                            maxLength={13}
                            label={'PhoneNumber'}
                            keyboardType="numeric"
                            onChangeText={handleChange('user_mobile')}
                            value={values.user_mobile}
                          />
                          <ButtonComponent
                            style={[buttonStyles.lineBlue, loginStyles.btnSend]}
                            title={t('common:sendingAuthenticationNumber')}
                            textType={[
                              buttonStyles.fontBlue,
                              loginStyles.btnSendTxt,
                            ]}
                            onPress={() => {
                              setFieldValue('sendAuthentication', true);
                              getCode(values?.user_mobile);
                            }}
                          />
                        </View>
                        <Text
                          style={[
                            formStyles.textInputComment,
                            textStyles.alertRed,
                          ]}>
                          {touched.user_mobile && errors.user_mobile}
                        </Text>

                        {values.sendAuthentication ? (
                          <>
                            <TextInput
                              style={[formStyles.comTextInput]}
                              placeholder={t('common:pleaseEnterVerification')}
                              keyboardType="numeric"
                              // label={'VerificationCode'}

                              onChangeText={handleChange(
                                'sendAuthentication_number',
                              )}
                              value={values.sendAuthentication_number}
                            />
                            {/* <Text
                              style={[formStyles.textInputComment, textStyles.alertRed]}>
                              {touched.sendAuthentication_number && errors.sendAuthentication_number}
                            </Text> */}
                          </>
                        ) : (
                          ''
                        )}
                      </View>
                      {/** kr name */}
                      <View
                        style={[formStyles.inputBox, layoutStyles.boardTop10]}>
                        <Text style={formStyles.comTextLabel}>
                          {t('common:koreanName')}
                        </Text>
                        <TextInput
                          style={[
                            formStyles.comTextLabel,
                            textStyles.blue,
                            layoutStyles.mgTop10,
                          ]}
                          label={'UserName'}
                          value={values.user_name}
                          onChangeText={handleChange('user_name')}
                        />
                        {/* <Text
                          style={[
                            formStyles.comTextLabel,
                            textStyles.blue,
                            layoutStyles.mgTop10,
                          ]}>
                          {userDetails?.user_name}
                        </Text> */}
                      </View>
                      {/** en name */}
                      <View style={formStyles.inputBox}>
                        <Text style={formStyles.comTextLabel}>
                          {t('common:englishName')}
                        </Text>
                        <TextInput
                          style={[
                            formStyles.comTextLabel,
                            textStyles.blue,
                            layoutStyles.mgTop10,
                          ]}
                          label={'LastName'}
                          value={values?.last_name}
                          onChangeText={handleChange('last_name')}
                        />
                        <TextInput
                          style={[
                            formStyles.comTextLabel,
                            textStyles.blue,
                            layoutStyles.mgTop10,
                          ]}
                          label={'FirstName'}
                          value={values?.first_name}
                          onChangeText={handleChange('first_name')}
                        />
                        {/* <Text
                          style={[
                            formStyles.comTextLabel,
                            textStyles.blue,
                            layoutStyles.mgTop10,
                          ]}>
                          {userDetails?.last_name} {userDetails?.first_name}
                        </Text> */}
                      </View>
                      {/** user email */}
                      {/* <View style={formStyles.inputBox}>
                        <Text style={formStyles.comTextLabel}>
                          {t('common:emailInfo')}
                        </Text>
                        <TextInput
                          style={[
                            formStyles.comTextLabel,
                            textStyles.blue,
                            layoutStyles.mgTop10,
                          ]}
                          label={'UserEmail'}
                          value={values?.user_email}
                          onChangeText={handleChange('user_email')}
                        />
                      </View> */}
                      {/** Leave */}
                      <TouchableOpacity
                        onPress={() => navigation.navigate('Leave')}
                        style={[
                          layoutStyles.flexRowCenter,
                          layoutStyles.posRight,
                        ]}>
                        <Text style={menuStyles.menuText}>
                          {t('common:leave')}
                        </Text>
                        <FastImage
                          source={require('../../assets/img/btn_arrow.png')}
                          style={[myStyles.iconArrowRight]}
                        />
                      </TouchableOpacity>
                      {/* Agreement check */}
                      <Agree
                        allCheck={true}
                        handleCheckboxClick={index =>
                          handleCheckboxClick(index)
                        }
                        handleCheckAllClick={handleCheckAllClick}
                        checkboxes={checkboxes}
                      />
                    </View>
                    <ButtonComponent
                      onPress={handleSubmit}
                      title={t('common:modificationsCompleted')}
                      style={[buttonStyles.bgBlue, buttonStyles.btnBdrNone]}
                      textType={[buttonStyles.fontWhite]}
                    />
                  </>
                )}
              </Formik>

              <ModalComponent
                modalVisible={modalVisible}
                setModalVisible={setModalVisible}>
                <NewPwComponent setModalVisible={setModalVisible} />
              </ModalComponent>
            </>
          ) : null}
        </ScrollView>
      </View>

      {/* Modal */}
      <ModalComponent
        modalVisible={modalVisible2}
        setModalVisible={setModalVisible2}>
        <View style={textStyles.container}>
          <Text style={textStyles.modalText}>{t('common:selectPicture')}</Text>
          <View style={[buttonStyles.wrap, buttonStyles.wrapSpace]}>
            <ButtonComponent
              title={t('common:camera')}
              style={[
                buttonStyles.bgWhite,
                buttonStyles.btnSm,
                buttonStyles.many,
              ]}
              textType={[buttonStyles.fontBlack, buttonStyles.font15]}
              onPress={openCamera}
            />
            <ButtonComponent
              title={t('common:gallery')}
              style={[
                buttonStyles.bgBlue,
                buttonStyles.btnSm,
                buttonStyles.many,
              ]}
              textType={[buttonStyles.fontWhite, buttonStyles.font15]}
              onPress={openGallery}
            />
          </View>
        </View>
      </ModalComponent>
    </SafeAreaView>
  );
};
export default Profile;
