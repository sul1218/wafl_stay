import React, {useState, useEffect} from 'react';
import {
  View,
  TouchableOpacity,
  Image,
  Alert,
  Platform,
  PermissionsAndroid,
  ActivityIndicator,
} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useSelector, useDispatch} from 'react-redux';
import layoutStyles from '../../assets/styles/layout';
import commonStyles from '../../assets/styles/common';
import menuStyles from '../../assets/styles/menu';
import buttonStyles from '../../assets/styles/button';
import textStyles from '../../assets/styles/text';
import myStyles from '../../assets/styles/mypage';
import Header from '../../components/Inc/HeaderComponent';
import Text from '../../components/Inc/TextComponent';
import FullImg from '../../components/Inc/fullImgComponent';
import FullImgUri from '../../components/Inc/fullImgURIComponent'; //profile img
import ModalComponent from '../../components/Inc/Modal'; //Modal
import ButtonComponent from '../../components/Inc/ButtonComponent';
import {resetAllPersistedStates} from '../../utils/resetPersistedStates';
import {useNavigation} from '@react-navigation/native';
import {loginCreators} from '../Member/Login/redux/login.action';
import FastImage from 'react-native-fast-image';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import {BASE_URL} from '../../config';
import {request, PERMISSIONS} from 'react-native-permissions';
import axios from 'axios';
import qs from 'qs';
import {calendarFormat} from 'moment';
import {createImageProgress} from 'react-native-image-progress';

const MyHeader = route => {
  const [modalVisible, setModalVisible] = useState(false);
  const {loginUser, userDetails} = useSelector(state => state.user);
  const [profillFileSeq, setProfillFileSeq] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const CustomFastImage = createImageProgress(FastImage);
  useEffect(() => {
    loginUser?.accessToken ? dispatch(loginCreators.userInfo()) : null;
  }, [loginUser, profillFileSeq]);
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
            setIsLoading(false);
          }
        }
      })
      .catch(function (error) {
        console.log(error);
        setIsLoading(false);
      });
  };
  const fnOpenModal = () => {
    setModalVisible(true);
  };
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const {t} = useTranslation();
  const openCamera = async () => {
    try {
      if (Platform.OS === 'android') {
        const guranted = await request(PERMISSIONS.ANDROID.CAMERA);
        if (guranted === 'granted') {
          const result = await launchCamera();
          console.log('xx- result', result);
          setModalVisible(false);
          setIsLoading(true);
          if (result.didCancel) {
            return null;
          }

          const file = {
            uri: result?.assets?.[0]?.uri,
            type: result?.assets?.[0]?.type,
            name: result?.assets?.[0]?.fileName,
          };

          let formData = new FormData();
          formData.append('file', file);
          formData.append('upload_ty', 'profile_img');

          let config = {
            method: 'post',
            maxBodyLength: Infinity,
            headers: {
              'x-ncp-apigw-timestamp': `${getTimestampInMilliSeconds()}`,
              'Content-Type': 'multipart/form-data',
              Authorization: `Bearer ${loginUser.accessToken}`,
            },
            body: formData,
          };
          await fetch(`${BASE_URL}/upload/image`, config)
            .then(res => res.json())
            .then(response => {
              if (response.messageCode === 200) {
                console.log('response.data===========>', response.data);
                setProfillFileSeq(response.data[0].up_file_seq);
              }
            })
            .catch(x => {
              setIsLoading(false);
              Alert.alert(`${x}`, 'Try Again...');
              console.error('error', x);
            });
        } else {
          console.log('Camera Permission Deniend');
        }
      } else {
        const result = await launchCamera();
        setModalVisible(false);
        setIsLoading(true);

        if (result.didCancel) {
          return null;
        }

        const file = {
          uri: result?.assets?.[0]?.uri,
          type: 'multipart/form-data',
          name: result?.assets?.[0]?.fileName,
        };

        let formData = new FormData();
        formData.append('upload_ty', 'profile_img');
        formData.append('file', file);

        let config = {
          method: 'post',
          maxBodyLength: Infinity,
          url: `${BASE_URL}/upload/image`,
          headers: {
            'x-ncp-apigw-timestamp': `${getTimestampInMilliSeconds()}`,
            'Content-Type': 'application/x-www-form-urlencoded',
            Authorization: `Bearer ${loginUser.accessToken}`,
          },
          data: formData,
        };

        axios
          .request(config)
          .then(response => {
            if (response.data.messageCode === 200) {
              console.log('response.data===========>', response);
              setProfillFileSeq(response.data.data[0].up_file_seq);
            }
          })
          .catch(error => {
            console.log(error);
            setIsLoading(false);
          });
      }
    } catch (e) {
      console.log(e);
      setIsLoading(false);
    }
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
      const newImageUri = "file:///" + imageUri.split("file:/").join("");


      const formData = new FormData();
      formData.append('upload_ty', 'profile_img');
      formData.append('file', {
        uri: imageUri,
        type: mime.getType(newImageUri),
        name: newImageUri.split("/").pop() || 'image.jpg',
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
      const ExtChk = fnFileChk(newImageUri.split("/").pop());

      if (ExtChk) {
        await axios.post(serverURL, formData, config)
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
  return (
    <View>
      <View style={myStyles.myActivityUser}>
        <View style={myStyles.topProfile}>
          {userDetails?.profile_img ? (
            !isLoading ? (
              <CustomFastImage
                source={{uri: userDetails?.profile_img}}
                style={menuStyles.profileImgArea}
                indicator={() => (
                  <ActivityIndicator
                    color="#fff"
                    size="large"
                    style={menuStyles.profileImgArea}
                  />
                )}
              />
            ) : (
              <ActivityIndicator
                color="#fff"
                size="large"
                style={menuStyles.profileImgArea}
              />
            )
          ) : (
            // <FullImgUri
            //   style={isLoading ? null : menuStyles.profileImgArea}
            //   source={userDetails?.profile_img}
            // />

            <FullImg
              style={menuStyles.profileImgArea}
              source={require('../../assets/img/img_profile.png')}
            />
          )}

          <View style={myStyles.profileTxt}>
            {loginUser?.accessToken ? (
              <>
                <View style={myStyles.profileNameBox}>
                  <Text
                    style={myStyles.profileName}
                    numberOfLines={1}
                    ellipsizeMode="tail">
                    {userDetails?.user_name}
                    {t('common:sir')}
                  </Text>
                </View>
                <Text
                  style={myStyles.profileEmail}
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  {userDetails?.user_email}
                </Text>
              </>
            ) : (
              <Text style={menuStyles.topTit}>
                {t('common:loginAnd')}
                {'\n'}
                {t('common:useTheService')}
              </Text>
            )}
          </View>
          {loginUser?.accessToken ? (
            <TouchableOpacity style={menuStyles.link} onPress={fnOpenModal}>
              <Text
                style={[myStyles.profileEmail, myStyles.IconLogout]}
                numberOfLines={1}
                ellipsizeMode="tail">
                {t('common:changeProfile')}
              </Text>
            </TouchableOpacity>
          ) : (
            <></>
          )}
        </View>
      </View>

      {/*alert 알럿 */}
      <ModalComponent
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}>
        <Text style={textStyles.modalText}>{t('common:selectPicture')}</Text>
        <View style={[buttonStyles.roomButton, buttonStyles.wrapSpace]}>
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
            onPress={openGallery}
            style={[buttonStyles.bgBlue, buttonStyles.btnSm, buttonStyles.many]}
            textType={[buttonStyles.fontWhite, buttonStyles.font15]}
          />
        </View>
      </ModalComponent>
    </View>
  );
};

export default MyHeader;
