import React, {useEffect, useState} from 'react';
import {View, TouchableOpacity, ActivityIndicator} from 'react-native';
import {useTranslation} from 'react-i18next';
import layoutStyles from '../../../assets/styles/layout';
import buttonStyles from '../../../assets/styles/button';
import formStyles from '../../../assets/styles/form';
import feedVStyles from '../../../assets/styles/feedVideo';
import Text from '../../../components/Inc/TextComponent'; //font
import ButtonComponent from '../../../components/Inc/ButtonComponent';
import {launchImageLibrary} from 'react-native-image-picker';

import FastImage from 'react-native-fast-image';
import {useSelector} from 'react-redux';

const VideoTab = ({
  navigation,
  param,
  values,
  edit,
  //  touched, errors,
  screen,
  feedData,
  handleSubmit,
  setFieldValue,
  Token,
  ChannelId,
  CategoryId,
  getTimestampInMilliSeconds,
}) => {
  const {t, i18n} = useTranslation();
  const [hotel, setHotel] = useState();
  const {feedDetail} = useSelector(state => state.feedStates);

  console.log('xxx--->>>param', param);
  // console.log('xx--feedDetail', feedDetail?.hotel_data[0]);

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
  }, [param, feedDetail]);
  return (
    <>
      <View style={formStyles.inputBox}>
        <>
          <View style={[formStyles.addFile, layoutStyles.tabContents]}>
            {/* uploading */}
            {values.uploading === true ? (
              <>
                <ActivityIndicator />
                <Text style={formStyles.addFileText}>
                  {t('common:uploaDing')}
                </Text>
              </>
            ) : (
              ``
            )}
          </View>
          {values.upload === true ? (
            ''
          ) : (
            <Text style={formStyles.addFileText}>
              {t('common:addVideoTxt')}
              {'\n'}
              {t('common:addVideoLess')}
            </Text>
          )}
          {values.upload === true ? (
            <Text style={formStyles.addFileText}>{values?.media_id}</Text>
          ) : (
            <ButtonComponent
              onPress={async () => {
                try {
                  const options = {
                    title: 'Select video',
                    mediaType: 'video',
                    path: 'video',
                    quality: 1,
                  };

                  const result = await launchImageLibrary(options);
                  if (result.didCancel) {
                    return null;
                  }

                  const formdata = new FormData();
                  const file = {
                    uri: result?.assets?.[0]?.uri,
                    type: 'multipart/form-data',
                    name: result?.assets?.[0]?.fileName,
                  };
                  formdata.append('file', file), result?.assets?.[0]?.fileName;
                  /************ media upload start *************/
                  var myHeaders = new Headers();
                  myHeaders.append('X-Mbus-Token', Token);
                  myHeaders.append('X-Mbus-Channel', ChannelId);

                  var requestOptions = {
                    method: 'POST',
                    headers: myHeaders,
                    body: formdata,
                    redirect: 'follow',
                  };
                  setFieldValue('uploading', true);
                  fetch(
                    `${process.env.midibusAPI}/v2/media/${CategoryId}`,
                    requestOptions,
                  )
                    .then(response => response.text())
                    .then(result => {
                      const res = JSON.parse(result);

                      var myHeaders = new Headers();
                      myHeaders.append('X-Mbus-Token', Token);
                      myHeaders.append('Content-Type', 'application/json');

                      var requestOptions = {
                        method: 'GET',
                        headers: myHeaders,
                        redirect: 'follow',
                      };

                      if (res.media_id) {
                        setFieldValue('media_id', res.media_id);
                        setFieldValue('upload', true);
                        setFieldValue('uploading', false);
                      }
                    })
                    .catch(error => console.log('error :', error));
                  /************ media upload end *************/
                } catch (e) {
                  console.log(e);
                }
              }}
              title={t('common:registerVideo')}
              style={[
                buttonStyles.bgBlue,
                buttonStyles.btnSm,
                buttonStyles.btnWauto,
              ]}
              textType={[buttonStyles.fontWhite, buttonStyles.font15]}
              beforeIcon={require('../../../assets/img/icon_feed.png')}
              beforeIconType={buttonStyles.iconImg}
            />
          )}
        </>
      </View>

      {/*thumbnail img*/}
      {/*<View style={formStyles.inputBox}>
                <Text
                    style={[
                        formStyles.comTextLabel,
                        formStyles.comTextLabelline,
                    ]}>
                    {t('common:addThumb')}
                </Text>
                <View style={formStyles.addFile}>

                
                    {values.image_url ? (
                        <>
                            <FastImage
                                label={'img1'}
                                source={{ uri: values.image_url }}
                                style={formStyles.addFileThumb}
                            />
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

                            const file = {
                                uri: result?.assets?.[0]?.uri,
                                type: 'multipart/form-data',
                                name: result?.assets?.[0]?.fileName,
                            };

                            let formData = new FormData();
                            formData.append('upload_ty', 'hotel');
                            formData.append('file', file);

                            let config = {
                                method: 'post',
                                maxBodyLength: Infinity,
                                url: `${BASE_URL}/upload/image`,
                                headers: {
                                    'x-ncp-apigw-timestamp': `${getTimestampInMilliSeconds()}`,
                                    'Content-Type': 'application/x-www-form-urlencoded',
                                },
                                data: formData,
                            };

                            axios
                                .request(config)
                                .then(response => {
                                    if (response.data.messageCode === 200) {
                                        setFieldValue(
                                            'image_url',
                                            result?.assets?.[0]?.uri,
                                        );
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
        */}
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
                {hotel.hotel_name}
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
              {hotel.hotel_addr}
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

                                const res = JSON.stringify(result);
                                const file = {
                                    uri: result?.[0]?.uri,
                                    type: 'multipart/form-data',
                                    name: result?.[0]?.name,
                                };

                                let formData = new FormData();
                                formData.append('upload_ty', 'feeds');
                                formData.append('file', file);

                                let config = {
                                    method: 'post',
                                    maxBodyLength: Infinity,
                                    url: `${BASE_URL}/upload/file`,
                                    headers: {
                                        'x-ncp-apigw-timestamp': `${getTimestampInMilliSeconds()}`,
                                        //'x-ncp-apigw-signature-v2': `${getTimestampInMilliSeconds()}`,
                                        'Content-Type': 'application/x-www-form-urlencoded',
                                    },
                                    data: formData,
                                };

                                axios
                                    .request(config)
                                    .then(response => {
                                        if (response.data.messageCode === 200) {
                                            setFieldValue('file_name', result?.[0]?.name);
                                            setFieldValue(
                                                'feed_att_seq',
                                                response.data.data[0].up_file_seq,
                                            );
                                        }
                                    })
                                    .catch(error => {
                                        console.log(error);
                                    });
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
        onPress={() => (values.upload === true ? handleSubmit() : ``)}>
        <Text style={[buttonStyles.fontWhite]}>{t('common:ok')}</Text>
      </ButtonComponent>
    </>
  );
};

export default VideoTab;
