import React, {useEffect, useState} from 'react';
import {View, TextInput, TouchableOpacity} from 'react-native';
import {useTranslation} from 'react-i18next';
import layoutStyles from '../../../assets/styles/layout';
import buttonStyles from '../../../assets/styles/button';
import formStyles from '../../../assets/styles/form';
import textStyles from '../../../assets/styles/text';
import feedVStyles from '../../../assets/styles/feedVideo';
import Text from '../../../components/Inc/TextComponent'; //font
import ButtonComponent from '../../../components/Inc/ButtonComponent';
import DocumentPicker from 'react-native-document-picker';
import {launchImageLibrary} from 'react-native-image-picker';
import {useSelector} from 'react-redux';
import axios from 'axios';
import {BASE_URL} from '../../../config';
import FastImage from 'react-native-fast-image';
import mime from 'mime';

const LinkTab = ({
  navigation,
  param,
  values,
  feedData,
  file_data,
  edit,
  screen,
  // touched, errors,
  handleChange,
  handleSubmit,
  setFieldValue,
  getTimestampInMilliSeconds,
}) => {
  const {loginUser} = useSelector(state => state.user);
  const {t, i18n} = useTranslation();
  const {feedDetail} = useSelector(state => state.feedStates);

  const [hotel, setHotel] = useState();

  useEffect(() => {
    param?.hotel_id
      ? setHotel(param)
      : (setHotel({
          hotel_id: feedData?.expd_hotel_id,
          hotel_name: feedData?.hotel_name_en,
          hotel_addr: feedData?.hotel_addr1_en,
          hotel_seq: feedData?.hotel_seq,
          resv_seq: feedData?.resv_seq,
        }),
        console.log('xx--setHotel chala'));
  }, [param, feedData]);

  return (
    <>
      <View style={formStyles.inputBox}>
        {/*add file link*/}
        <View style={formStyles.inputBox}>
          <View style={[layoutStyles.centerPadding, layoutStyles.tabContents]}>
            <Text style={formStyles.comTextLabel}>{t('common:videoUrl')}</Text>
            <TextInput
              key={'feed_url'}
              label={'Feed_url'}
              onChangeText={handleChange('feed_url')}
              value={values.feed_url}
              style={[formStyles.comTextInput]}
              placeholder={t('common:videoUrlInput')}
            />
            <Text style={formStyles.textInputComment}>
              {t('common:videoUrlTxt')}
            </Text>
          </View>
        </View>
      </View>

      {/*thumbnail img*/}
      <View style={formStyles.inputBox}>
        <Text style={[formStyles.comTextLabel, formStyles.comTextLabelline]}>
          {t('common:addThumb')}
        </Text>
        <View style={formStyles.addFile}>
          {/*thumbnail*/}

          {file_data?.img_url ? (
            <>
              <FastImage
                label={'img1'}
                source={{uri: file_data.img_url}}
                style={formStyles.addFileThumb}
                resizeMode={FastImage.resizeMode.contain}
              />
              {/*button delete*/}
              <View style={formStyles.addFileDel}>
                <TouchableOpacity
                  onPress={() => {
                    setFieldValue('image_url', null);
                    setFieldValue('image', null);
                  }}>
                  <FastImage
                    label={'img2'}
                    source={require('../../../assets/img/btn_close_movie.png')}
                    style={formStyles.addFileDelIcon}
                  />
                </TouchableOpacity>
              </View>
            </>
          ) : null}
        </View>
        <Text style={formStyles.addFileText}>
          {t('common:imageAttach')}
          {'\n'}
          {t('common:byteLess')}
        </Text>
        <ButtonComponent
          onPress={async () => {
            try {
              const result = await launchImageLibrary();
              if (result.didCancel) {
                return null;
              }

              let imgSize = result?.assets[0]?.fileSize;
              let maxSize = 10 * 1024 * 1024;

              if (imgSize > maxSize) {
                Alert.alert(t('common:FeedFileSize'));
                return;
              }

              const imageUri = result?.assets?.[0]?.uri;
              const newImageUri =
                'file:///' + imageUri.split('file:/').join('');

              const formData = new FormData();
              formData.append('upload_ty', 'hotel');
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

              await axios
                .post(serverURL, formData, config)
                .then(response => {
                  console.log(response);
                  if (response.data.messageCode === 200) {
                    //response.data.data[0].up_file_seq up_file_seq
                    setFieldValue('image_url', result?.assets?.[0]?.uri);
                    setFieldValue(
                      'feed_thumb_seq',
                      response.data.data[0].up_file_seq,
                    );

                    setFieldValue('encoding_YN', 'N');
                  }
                })
                .catch(error => {
                  console.log(error);
                });
            } catch (e) {
              console.log(e);
            }
          }}
          title={t('common:addImg')}
          style={[
            buttonStyles.bgBlue,
            buttonStyles.btnSm,
            buttonStyles.btnWauto,
          ]}
          textType={[buttonStyles.fontWhite, buttonStyles.font15]}
          beforeIcon={require('../../../assets/img/icon_img.png')}
          beforeIconType={buttonStyles.iconImg}
        />
      </View>
      <View style={layoutStyles.centerPadding}>
        {/*visit hotel*/}
        <View style={formStyles.inputBox}>
          <Text style={[formStyles.comTextLabel, formStyles.comTextLabelline]}>
            {t('common:hotelsVisied')}
          </Text>
          {/* <Text
                        style={[formStyles.textInputComment, textStyles.alertRed]}>
                        {touched.hotel_seq && errors.hotel_seq}
                    </Text> */}
          <ButtonComponent
            onPress={() => {
              if (param?.screen || screen === 'MyActivity') {
                navigation.navigate('MyVisitHotelActivity', {
                  screen: screen ? screen : param?.screen,
                  edit: true,
                });
              } else if (param?.screen || screen === 'Main') {
                navigation.navigate('MyVisitHotelMain', {
                  screen: screen ? screen : param?.screen,
                  edit: true,
                });
              } else if (param?.screen || screen === 'Feed') {
                navigation.navigate('MyVisitHotel', {
                  screen: screen ? screen : param?.screen,
                  edit: edit,
                });
              } else if (param?.screen || screen === 'Reserve') {
                navigation.navigate('ReserveHotelPage', {
                  screen: screen ? screen : param?.screen,
                  edit: edit,
                });
              }
            }}
            title={t('common:findHotel')}
            style={[
              buttonStyles.bgBlue,
              buttonStyles.btnSm,
              buttonStyles.btnWauto,
            ]}
            textType={[buttonStyles.fontWhite, buttonStyles.font15]}
            beforeIcon={require('../../../assets/img/icon_search.png')}
            beforeIconType={buttonStyles.iconSearch}
          />
        </View>
        {hotel?.hotel_name ? (
          <View style={formStyles.inputBox}>
            <View style={feedVStyles.selectHotel}>
              <FastImage
                label={'img4'}
                source={require('../../../assets/img/icon_map.png')}
                style={feedVStyles.selectHotelIcon}
              />
              <Text style={feedVStyles.selectHotelName}>
                {hotel?.hotel_name}
              </Text>
              <TouchableOpacity onPress={() => setHotel()}>
                <FastImage
                  label={'img5'}
                  source={require('../../../assets/img/icon_close.png')}
                  style={feedVStyles.iconFileDelIcon}
                />
              </TouchableOpacity>
            </View>
            <Text style={feedVStyles.selectHotelAddress}>
              {hotel?.hotel_addr}
            </Text>
          </View>
        ) : null}
        {/*add file*/}
        {/* <View style={formStyles.inputBox}>
                    <Text
                        style={[
                            formStyles.comTextLabel,
                            formStyles.comTextLabelline,
                        ]}>
                        {t('common:addReferenceFile')}
                    </Text>

                    <ButtonComponent
                        onPress={async () => {
                            try {
                                const result = await DocumentPicker.pick({
                                    type: [DocumentPicker.types.allFiles],
                                  });

                                // const res = JSON.stringify(result);

                                const fileUri = result[0]?.uri;
                                const fileName = result[0]?.name;

                                // const imageUri = result?.assets?.[0]?.uri;
                                const newFileUri = "content:///" + fileUri.split("content:/").join("");
                                //result?.[0]?.uri

                                console.log(fileUri);
                                console.log(fileName);
                                console.log(mime.getType(fileUri));
                                console.log(newFileUri.split("/").pop());
                         

                                const formData2 = new FormData();
                                formData2.append('upload_ty', 'feeds');
                                formData2.append('file', {
                                    uri: result[0]?.uri,
                                    type: result[0]?.type,
                                    name: result[0]?.name,
                                });
    
                                const serverURL = `${BASE_URL}/upload/file`; // 예시 URL

                                const config = {
                                    headers: {
                                        'x-ncp-apigw-timestamp': `${getTimestampInMilliSeconds()}`,
                                        'Content-Type': 'multipart/form-data',
                                        //  Authorization: `Bearer ${loginUser.accessToken}`,
                                    },
                                };
    
                                await axios.post(serverURL, formData2, config)
                                    .then(response => {
                                        console.log(response);
                                        if (response.data.messageCode === 200) {
                                            setFieldValue('file_name', result?.[0]?.name);
                                            setFieldValue(
                                                'feed_att_seq',
                                                response.data.data[0].up_file_seq,
                                            );
                                        }
                                    })
                                    .catch(error => {
                                        if (error.response) {
                                            // 서버로부터 오류 응답이 돌아온 경우
                                            console.error('Error status:', error.response.status);
                                            console.error('Error data:', error.response.data);
                                          } else if (error.request) {
                                            // 서버로 요청이 보내지지 않은 경우 (네트워크 오류 등)
                                            console.error('No response received:', error.request);
                                            console.error('No response received:', error.message);
                                          } else {
                                            // 오류 요청을 만드는 과정에서 오류가 발생한 경우
                                            console.error('Error:', error.message);
                                          }
                                    });
                                // const file = {
                                //     uri: result?.[0]?.uri,
                                //     type: 'multipart/form-data',
                                //     name: result?.[0]?.name,
                                // };

                                // let formData = new FormData();
                                // formData.append('upload_ty', 'feeds');
                                // formData.append('file', file);

                                // let config = {
                                //     method: 'post',
                                //     maxBodyLength: Infinity,
                                //     url: `${BASE_URL}/upload/file`,
                                //     headers: {
                                //         'x-ncp-apigw-timestamp': `${getTimestampInMilliSeconds()}`,
                                //         //'x-ncp-apigw-signature-v2': `${getTimestampInMilliSeconds()}`,
                                //         'Content-Type': 'application/x-www-form-urlencoded',
                                //     },
                                //     data: formData,
                                // };

                                // axios
                                //     .request(config)
                                //     .then(response => {
                                //         if (response.data.messageCode === 200) {
                                //             setFieldValue('file_name', result?.[0]?.name);
                                //             setFieldValue(
                                //                 'feed_att_seq',
                                //                 response.data.data[0].up_file_seq,
                                //             );
                                //         }
                                //     })
                                //     .catch(error => {
                                //         console.log(error);
                                //     });
                            } catch (e) {
                                console.log(e);
                            }
                        }}
                        title={t('common:addFile')}
                        style={[
                            buttonStyles.bgBlue,
                            buttonStyles.btnSm,
                            buttonStyles.btnWauto,
                        ]}
                        textType={[buttonStyles.fontWhite, buttonStyles.font15]}
                        beforeIcon={require('../../../assets/img/icon_list.png')}
                        beforeIconType={buttonStyles.iconList}
                    />
                </View> */}
        {/* {values.file_name ? (
                    <View style={formStyles.inputBox}>
                        <View style={feedVStyles.selectFile}>
                            <Text style={feedVStyles.fileName}>
                                {values.file_name}
                            </Text>
                            <View>
                                <TouchableOpacity
                                    onPress={() => {
                                        setFieldValue('file_name', null);
                                        setFieldValue('feed_att_seq', null);
                                    }}>
                                    <FastImage
                                        label={'img6'}
                                        source={require('../../../assets/img/icon_close.png')}
                                        style={feedVStyles.iconFileDelIcon}
                                    />
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                ) : null} */}
      </View>
      <ButtonComponent
        style={[
          values.upload === true ? buttonStyles.bgBlue : buttonStyles.bgGray,
          buttonStyles.btnBdrNone,
          feedVStyles.UploadBottom,
        ]}
        onPress={() => handleSubmit()}>
        <Text style={[buttonStyles.fontWhite]}>{t('common:ok')}</Text>
      </ButtonComponent>
    </>
  );
};

export default LinkTab;
