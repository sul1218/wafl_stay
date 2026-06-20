import React, {useState, useEffect} from 'react';
import {
  View,
  TextInput,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import {useTranslation} from 'react-i18next';
import layoutStyles from '../../assets/styles/layout';
import buttonStyles from '../../assets/styles/button';
import formStyles from '../../assets/styles/form';
import textStyles from '../../assets/styles/text';
import feedVStyles from '../../assets/styles/feedVideo';
import {useDispatch, useSelector} from 'react-redux';
import Header from '../../components/Inc/HeaderComponent'; //hearder
import Text from '../../components/Inc/TextComponent'; //font
import ButtonComponent from '../../components/Inc/ButtonComponent';
import {Formik} from 'formik';
import DocumentPicker from 'react-native-document-picker';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import axios from 'axios';
import base64 from 'base-64';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {BASE_URL} from '../../config';
// import { feedCreators } from './redux/feed.action';
import qs from 'qs';
import {ValidationSchemaForWrite} from './utils';
import FastImage from 'react-native-fast-image';

const FeedList = ({navigation, route}) => {
  const {loginUser} = useSelector(state => state.user);
  const param = route?.params;
  const {t, i18n} = useTranslation();
  const dispatch = useDispatch();
  const {feedWriteLoading} = useSelector(state => state.loadingStates);

  const [Token, setToken] = useState('');
  const [CategoryId, setCategoryId] = useState('');
  const [ChannelId, setChannelId] = useState('');

  const str = `${process.env.midibusEmail}:${process.env.midibusAPIKey}`;
  const enc = base64.encode(str);

  useEffect(() => {
    const getData = async () => {
      try {
        const value = await AsyncStorage.getItem('mediBusToken');
        if (value !== null) {
          //setToken(value);
          getBusToken();
        } else {
          getBusToken();
        }
      } catch (error) {
        console.log(error);
      }
    };
    // 함수 실행
    getData();
  }, []);

  const getBusToken = async () => {
    if (!Token || Token === '') {
      var six_hours_later = new Date();
      six_hours_later.setHours(six_hours_later.getHours() + 15);
      var sliceRs = String(six_hours_later.getTime()).slice(0, 10);

      if (sliceRs) {
        var myHeaders = new Headers();
        myHeaders.append('Authorization', `Basic ${enc}`);
        myHeaders.append('Content-Type', 'application/json');

        var formdata = new FormData();

        var requestOptions = {
          method: 'GET',
          headers: myHeaders,
          // body: formdata,
          redirect: 'follow',
        };

        await fetch(
          `${process.env.midibusAPI}/v2/token?expire=${sliceRs}`,
          requestOptions,
        )
          .then(response => response.text())
          .then(result => {
            const res = JSON.parse(result);
            setToken(res.token);
            AsyncStorage.setItem('mediBusToken', res.token);
            AsyncStorage.setItem('mediBusExpire', sliceRs);
          })
          .catch(error => console.log('error', error));
      }
    }
  };

  function getTimestampInMilliSeconds() {
    return Math.floor(Date.now());
  }

  useEffect(() => {
    const getData = async () => {
      try {
        var myHeaders = new Headers();
        myHeaders.append('X-Mbus-Token', Token);
        myHeaders.append('Content-Type', 'application/json');

        var requestOptions = {
          method: 'GET',
          headers: myHeaders,
          redirect: 'follow',
        };

        fetch(`${process.env.midibusAPI}/v2/media`, requestOptions)
          .then(response => response.text())
          .then(result => {
            const res = JSON.parse(result);
            const newData = res.category_list.filter(
              e => e.category_name === 'waflstay',
            );
            if (newData) {
              setCategoryId(newData[0].category_id);
              // setChannelId(newData[0].channel_id);
              setChannelId('ch_1888e4f5');
            }
          })
          .catch(error => console.log('error', error));
      } catch (error) {
        console.log(error);
      }
    };

    if (Token) {
      getData();
    }
  }, [Token]);

  const AlertWindow = (title, contents) => {
    Alert.alert(
      title,
      contents,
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
  };
  return (
    <SafeAreaView style={layoutStyles.container}>
      <Header title={t('common:feedUpload')} />
      <ScrollView>
        <Formik
          initialValues={{
            hotel_id: '',
            feed_ty_cd: 'upload',
            feed_title: '',
            feed_desc: '',
            feed_url: '',
            media_id: null,
            feed_thumb_seq: '',
            feed_att_seq: '',
            resv_seq: '',
            image_url: null,
            image: null,
            movie_url: null,
            tab: false,
            file_name: '',
            up_file_seq: '',
            feed_thumb_url: '',
            hotel_seq: '',
            encoding_YN: 'N',
            upload: false,
            uploading: false,
          }}
          onSubmit={values => {
            if (values.feed_title === '') {
              AlertWindow(t('common:FeedTitle'), t('common:FeedTitleBody'));
              return false;
            } else if (values.feed_desc === '') {
              AlertWindow(
                t('common:FeedContents'),
                t('common:FeedContentBody'),
              );
              return false;
            } else if (!param?.hotel_seq) {
              AlertWindow(t('common:FeedHotel'), t('common:FeedHotelId'));
              return false;
            }
            if (values.upload === false) {
              if (!values.media_id) {
                AlertWindow(
                  t('common:VideoRegistration'),
                  t('common:VideoRegistrationError'),
                );
                return false;
              }
              return false;
            }
            if (values.feed_ty_cd === 'youtube') {
              if (values.feed_thumb_seq === 0) {
                return false;
              } else if (values.feed_url === '') {
                return false;
              }
            }

            let data = qs.stringify({
              hotel_id: param?.hotel_id,
              feed_ty_cd: values.feed_ty_cd,
              feed_title: values.feed_title,
              feed_desc: values.feed_desc,
              feed_url: values.feed_url,
              media_id: values.media_id,
              feed_thumb_seq:
                values.feed_thumb_seq === 0 ? null : values.feed_thumb_seq,
              feed_att_seq:
                values.feed_att_seq === 0 ? null : values.feed_att_seq,
              hotel_seq: param?.hotel_seq,
              resv_seq: param?.resv_seq,
            });

            ///feed/write-jwt
            let config = {
              method: 'post',
              maxBodyLength: Infinity,
              url: `${BASE_URL}/feed/write-jwt`,
              headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                Authorization: `Bearer ${loginUser.accessToken}`,
              },
              data: data,
            };

            axios
              .request(config)
              .then(response => {
                const {messageCode, messageString, data} = response.data;
                if (messageCode === 200 && messageString === 'SUCCESS') {
                  const {feed_seq} = data;
                  if (feed_seq) {
                    Alert.alert(t('common:feedWriteSUCCESS'));
                    navigation.navigate('Feed');
                  } else {
                    Alert.alert(t('common:feedWriteFAIL'));
                  }
                }
              })
              .catch(error => {
                console.log(error);
              });
          }}
          validationSchema={ValidationSchemaForWrite(t)}>
          {({
            handleChange,
            values,
            handleSubmit,
            setFieldValue,
            errors,
            touched,
          }) => (
            <>
              <TextInput
                key={'Feed_ty_cd'}
                label={'Feed_ty_cd'}
                style={{display: 'none'}}
                value={values.feed_ty_cd}
              />

              <TextInput
                style={{display: 'none'}}
                key={'Hotel_id'}
                onChangeText={handleChange('hotel_id')}
                label={'Hotel_id'}
                value={String(param?.hotel_id)}
              />
              <TextInput
                style={{display: 'none'}}
                key={'Hotel_name'}
                onChangeText={handleChange('hotel_name')}
                value={param?.hotel_name}
              />
              <TextInput
                style={{display: 'none'}}
                key={'Hotel_addr'}
                onChangeText={handleChange('hotel_addr')}
                value={param?.hotel_addr}
              />
              <TextInput
                style={{display: 'none'}}
                label={'Hotel_seq'}
                onChangeText={handleChange('hotel_seq')}
                value={String(param?.hotel_seq)}
              />
              <TextInput
                style={{display: 'none'}}
                key={'Resv_seq'}
                onChangeText={handleChange('resv_seq')}
                value={String(param?.resv_seq)}
              />

              <View style={[layoutStyles.centerPadding]}>
                {/*feed title*/}
                <View style={formStyles.inputBox}>
                  <Text style={formStyles.comTextLabel}>
                    {t('common:title')}
                  </Text>
                  <TextInput
                    style={formStyles.comTextInput}
                    key={'Feed_title'}
                    label={'Feed_title'}
                    onChangeText={handleChange('feed_title')}
                    value={values.feed_title}
                    placeholder={t('common:feedTitle')}
                  />
                  <Text
                    style={[formStyles.textInputComment, textStyles.alertRed]}>
                    {touched.feed_title && errors.feed_title}
                  </Text>
                </View>
                {/*feed content*/}
                <View style={formStyles.inputBox}>
                  <Text style={formStyles.comTextLabel}>
                    {t('common:content')}
                  </Text>
                  <TextInput
                    style={[formStyles.comTextInput, formStyles.comTextInputLg]}
                    multiline={true}
                    key={'Feed_desc'}
                    label={'Feed_desc'}
                    onChangeText={handleChange('feed_desc')}
                    value={values.feed_desc}
                    placeholder={t('common:contentTxt')}
                  />
                  <Text
                    style={[formStyles.textInputComment, textStyles.alertRed]}>
                    {touched.feed_desc && errors.feed_desc}
                  </Text>
                </View>

                {/*feed tag*/}
                <View style={formStyles.inputBox}>
                  <Text
                    style={[
                      formStyles.comTextLabel,
                      formStyles.comTextLabelline,
                    ]}>
                    {t('common:theme')}{' '}
                    <Text style={formStyles.comTextLabelSub}>
                      ({t('common:upTo')})
                    </Text>
                  </Text>
                  <View style={formStyles.selectTag}>
                    <ButtonComponent
                      title="#핫플레이스"
                      style={[buttonStyles.lineGray, formStyles.selectTagBtn]}
                      textType={formStyles.selectTagBtnFont}
                    />
                    <ButtonComponent
                      title="#제주 숙박"
                      style={[buttonStyles.lineGray, formStyles.selectTagBtn]}
                      textType={formStyles.selectTagBtnFont}
                    />
                    <ButtonComponent
                      title="#인생숙박"
                      style={[buttonStyles.lineGray, formStyles.selectTagBtn]}
                      textType={formStyles.selectTagBtnFont}
                    />
                    <ButtonComponent
                      title="#뷰좋음"
                      style={[buttonStyles.lineGray, formStyles.selectTagBtn]}
                      textType={formStyles.selectTagBtnFont}
                    />
                    <ButtonComponent
                      title="#핫플레이스"
                      style={[buttonStyles.lineGray, formStyles.selectTagBtn]}
                      textType={formStyles.selectTagBtnFont}
                    />
                  </View>
                </View>
              </View>
              {/*add file video*/}
              <View style={formStyles.inputBox}>
                <View style={[layoutStyles.tab]}>
                  <TouchableOpacity
                    onPress={() => {
                      setFieldValue('tab', false);
                      setFieldValue('feed_ty_cd', 'upload');
                      setFieldValue('upload', false);
                    }}
                    style={[
                      layoutStyles.link,
                      !values.tab ? layoutStyles.isSelected : ``,
                    ]}>
                    <Text
                      style={[
                        layoutStyles.linkTxt,
                        !values.tab ? layoutStyles.isSelectedTxt : ``,
                      ]}>
                      {t('common:addVideo')}
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[
                      layoutStyles.link,
                      values.tab ? layoutStyles.isSelected : ``,
                    ]}
                    onPress={() => {
                      setFieldValue('tab', true);
                      setFieldValue('feed_ty_cd', 'youtube');
                      setFieldValue('upload', true);
                    }}>
                    <Text
                      style={[
                        layoutStyles.linkTxt,
                        values.tab ? layoutStyles.isSelectedTxt : ``,
                      ]}>
                      {t('common:videoLink')}
                    </Text>
                  </TouchableOpacity>
                </View>

                {!values.tab ? (
                  <>
                    <View
                      style={[formStyles.addFile, layoutStyles.tabContents]}>
                      {/*thumbnail*/}
                      {/* <FastImage
                        label={'img3'}
                        source={{ uri: values.movie_url }}
                        style={formStyles.addFileThumb}
                      /> */}
                      {/*button delete*/}
                      {/* {values.movie_url ?
                        <View style={formStyles.addFileDel}>
                          <TouchableOpacity onPress={() => {
                            setFieldValue("movie_url", null);
                            setFieldValue("movie", null);
                            setFieldValue("upload", false);
                          }}>
                            <FastImage
                              source={require('../../assets/img/btn_close_movie.png')}
                              style={formStyles.addFileDelIcon}
                            />
                          </TouchableOpacity>
                        </View>
                        : null
                      } */}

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
                    <Text style={formStyles.addFileText}>
                      {t('common:addVideoTxt')}
                      {'\n'}
                      {t('common:addVideoLess')}
                    </Text>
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
                          formdata.append('file', file),
                            result?.assets?.[0]?.fileName;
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
                              myHeaders.append(
                                'Content-Type',
                                'application/json',
                              );

                              var requestOptions = {
                                method: 'GET',
                                headers: myHeaders,
                                redirect: 'follow',
                              };

                              if (res.media_id) {
                                setFieldValue('media_id', res.media_id);
                                setFieldValue('upload', true);
                                setFieldValue('uploading', false);
                                // fetch(`${process.env.midibusAPI}/v2/media/${CategoryId}/${res.media_id}`, requestOptions)
                                //   .then(response => response.text())
                                //   .then(result => {
                                //     if (result) {

                                //       console.log(result);
                                //       const res2 = JSON.parse(result);
                                //       setFieldValue("movie_url", `https://${res2.poster_url}`);
                                //       setFieldValue("feed_thumb_url", `https://${res2.poster_url}`);
                                //       setFieldValue("feed_thumb_seq", res2.created);
                                //       setFieldValue("media_id", res.media_id);
                                //       setFieldValue("encoding_YN", 'Y');
                                //       //encoding_YN
                                //     }

                                //   })
                                //   .catch(error => console.log('error', error));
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
                      beforeIcon={require('../../assets/img/icon_feed.png')}
                      beforeIconType={buttonStyles.iconImg}
                    />
                  </>
                ) : (
                  <>
                    {/*add file link*/}
                    <View style={formStyles.inputBox}>
                      <View
                        style={[
                          layoutStyles.centerPadding,
                          layoutStyles.tabContents,
                        ]}>
                        <Text style={formStyles.comTextLabel}>
                          {t('common:videoUrl')}
                        </Text>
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
                  </>
                )}
              </View>

              {/*thumbnail img*/}
              <View style={formStyles.inputBox}>
                <Text
                  style={[
                    formStyles.comTextLabel,
                    formStyles.comTextLabelline,
                  ]}>
                  {t('common:addThumb')}
                </Text>
                <View style={formStyles.addFile}>
                  {/*thumbnail*/}

                  {values.image_url ? (
                    <>
                      <FastImage
                        label={'img1'}
                        source={{uri: values.image_url}}
                        style={formStyles.addFileThumb}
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
                            source={require('../../assets/img/btn_close_movie.png')}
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
                          //'x-ncp-apigw-signature-v2': `${getTimestampInMilliSeconds()}`,
                          'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        data: formData,
                      };

                      axios
                        .request(config)
                        .then(response => {
                          if (response.data.messageCode === 200) {
                            //response.data.data[0].up_file_seq up_file_seq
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
                  beforeIcon={require('../../assets/img/icon_img.png')}
                  beforeIconType={buttonStyles.iconImg}
                />
              </View>
              <View style={layoutStyles.centerPadding}>
                {/*visit hotel*/}
                <View style={formStyles.inputBox}>
                  <Text
                    style={[
                      formStyles.comTextLabel,
                      formStyles.comTextLabelline,
                    ]}>
                    {t('common:hotelsVisied')}
                  </Text>
                  <Text
                    style={[formStyles.textInputComment, textStyles.alertRed]}>
                    {touched.hotel_seq && errors.hotel_seq}
                  </Text>
                  <ButtonComponent
                    onPress={() =>
                      navigation.navigate('MyVisitHotel', {
                        param: param?.screen,
                      })
                    }
                    title={t('common:findHotel')}
                    style={[
                      buttonStyles.bgBlue,
                      buttonStyles.btnSm,
                      buttonStyles.btnWauto,
                    ]}
                    textType={[buttonStyles.fontWhite, buttonStyles.font15]}
                    beforeIcon={require('../../assets/img/icon_search.png')}
                    beforeIconType={buttonStyles.iconSearch}
                  />
                </View>
                {param?.hotel_name ? (
                  <View style={formStyles.inputBox}>
                    <View style={feedVStyles.selectHotel}>
                      <FastImage
                        label={'img4'}
                        source={require('../../assets/img/icon_map.png')}
                        style={feedVStyles.selectHotelIcon}
                      />
                      <Text style={feedVStyles.selectHotelName}>
                        {param.hotel_name}
                      </Text>
                      <TouchableOpacity>
                        <FastImage
                          label={'img5'}
                          source={require('../../assets/img/icon_close.png')}
                          style={feedVStyles.iconFileDelIcon}
                        />
                      </TouchableOpacity>
                    </View>
                    <Text style={feedVStyles.selectHotelAddress}>
                      {param.hotel_addr}
                    </Text>
                  </View>
                ) : null}
                {/*add file*/}
                <View style={formStyles.inputBox}>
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
                    beforeIcon={require('../../assets/img/icon_list.png')}
                    beforeIconType={buttonStyles.iconList}
                  />
                </View>
                {values.file_name ? (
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
                            source={require('../../assets/img/icon_close.png')}
                            style={feedVStyles.iconFileDelIcon}
                          />
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>
                ) : null}
              </View>
              <ButtonComponent
                style={[
                  values.upload === true
                    ? buttonStyles.bgBlue
                    : buttonStyles.bgGray,
                  buttonStyles.btnBdrNone,
                  feedVStyles.UploadBottom,
                ]}
                onPress={() => handleSubmit()}>
                <Text style={[buttonStyles.fontWhite]}>{t('common:ok')}</Text>
              </ButtonComponent>
            </>
          )}
        </Formik>
      </ScrollView>
    </SafeAreaView>
  );
};

export default FeedList;
