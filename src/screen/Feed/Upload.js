import React, {useState, useEffect} from 'react';
import {
  View,
  TextInput,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
  StatusBar,
  Platform,
  FlatList,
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
import LinkTab from './tab/LinkTab';
import VideoTab from './tab/VideoTab';
import {feedCreators} from './redux/feed.action';
import {Var} from '../../assets/styles/var';

const FeedList = ({navigation, route}) => {
  const {loginUser} = useSelector(state => state.user);
  const param = route?.params;
  const screen = param?.screen;

  const {t, i18n} = useTranslation();
  const selectedLanguageCode = i18n.language;
  const dispatch = useDispatch();
  const {feedThemes} = useSelector(state => state.feedStates);

  const {feedWriteLoading} = useSelector(state => state.loadingStates);

  const [Token, setToken] = useState('');
  const [CategoryId, setCategoryId] = useState('');
  const [ChannelId, setChannelId] = useState('');
  const [selectedTheme, setSelectedTheme] = useState([]);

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
    dispatch(feedCreators.feedTheme({lang: selectedLanguageCode}));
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

  if (Platform.OS === 'android') {
    StatusBar.setBackgroundColor('#000');
    // StatusBar.setTranslucent(false);
    StatusBar.setBarStyle('light-content');
  }

  const themeSelection = tag => {
    if (selectedTheme.includes(tag)) {
      setSelectedTheme(selectedTheme.filter(item => item !== tag));
    } else if (selectedTheme.length < 3) {
      setSelectedTheme([...selectedTheme, tag]);
    }
  };

  const renderTheme = ({item}) => {
    return (
      <TouchableOpacity
        onPress={() => themeSelection(item?.tag_val)}
        style={[
          layoutStyles?.themeItem,
          {
            borderColor: selectedTheme.includes(item?.tag_val)
              ? Var.blue
              : '#D3D3D3',
            backgroundColor: selectedTheme.includes(item?.tag_val)
              ? Var.blue
              : '#fff',
          },
        ]}>
        <Text
          style={{
            color: selectedTheme.includes(item?.tag_val) ? '#fff' : Var.black,
          }}>
          #{item?.tag_val}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={[layoutStyles.container, layoutStyles.containerBlack]}>
      <StatusBar
        translucent={false}
        backgroundColor={'#000'}
        barStyle={'light-content'}
      />
      <View style={layoutStyles.container}>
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
              }
              if (values.feed_ty_cd === 'youtube') {
                if (values.feed_url === '') {
                  AlertWindow(t('common:FeedUrl'), t('common:FeedContentUrl'));
                  return false;
                } else if (
                  values.image_url === null ||
                  values.image_url === ''
                ) {
                  AlertWindow(
                    t('common:FeedThumbnail'),
                    t('common:FeedContentThumbnail'),
                  );
                  return false;
                }
              } else {
                //media_id
                if (values.media_id === null || values.media_id === '') {
                  AlertWindow(t('common:FeedMedia'), t('common:FeedMediaBody'));
                  return false;
                }
              }

              if (!param?.hotel_seq) {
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
                theme: selectedTheme,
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
                      // navigation.navigate('Feed');
                      navigation.navigate('Mypage');
                    } else {
                      Alert.alert(t('common:feedWriteFAIL'));
                    }
                  }
                })
                .catch(error => {
                  console.log(error);
                });
            }}
            // validationSchema={ValidationSchemaForWrite(t)}
          >
            {({
              handleChange,
              values,
              handleSubmit,
              setFieldValue,
              // errors,
              // touched,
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
                    {/* <Text
                      style={[formStyles.textInputComment, textStyles.alertRed]}>
                      {touched.feed_title && errors.feed_title}
                    </Text> */}
                  </View>
                  {/*feed content*/}
                  <View style={formStyles.inputBox}>
                    <Text style={formStyles.comTextLabel}>
                      {t('common:content')}
                    </Text>
                    <TextInput
                      style={[
                        formStyles.comTextInput,
                        formStyles.comTextInputLg,
                      ]}
                      multiline={true}
                      key={'Feed_desc'}
                      label={'Feed_desc'}
                      onChangeText={handleChange('feed_desc')}
                      value={values.feed_desc}
                      placeholder={t('common:contentTxt')}
                    />
                    {/* <Text
                      style={[formStyles.textInputComment, textStyles.alertRed]}>
                      {touched.feed_desc && errors.feed_desc}
                    </Text> */}
                  </View>

                  {/* theme */}
                  <View style={[formStyles.inputBox, {flexDirection: 'row'}]}>
                    <Text style={formStyles.comTextLabel}>
                      {t('common:theme')}
                    </Text>
                    <Text style={{color: '#808080'}}>
                      {t('common:canBeSelected')}
                    </Text>
                  </View>
                  <FlatList
                    data={feedThemes?.data?.theme}
                    contentContainerStyle={{
                      flexWrap: 'wrap',
                      marginTop: 5,
                      width: '100%',
                    }}
                    renderItem={renderTheme}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                  />

                  {/*feed tag*/}
                  {/* <View style={formStyles.inputBox}>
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
                  </View> */}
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
                    <VideoTab
                      navigation={navigation}
                      param={
                        route?.params?.hotel_id ? route?.params : param?.data
                      }
                      screen={screen}
                      values={values}
                      // touched={touched} errors={errors}
                      handleSubmit={handleSubmit}
                      setFieldValue={setFieldValue}
                      Token={Token}
                      setToken={setToken}
                      setCategoryId={setCategoryId}
                      setChannelId={setChannelId}
                      ChannelId={ChannelId}
                      CategoryId={CategoryId}
                      getTimestampInMilliSeconds={getTimestampInMilliSeconds}
                    />
                  ) : (
                    <LinkTab
                      navigation={navigation}
                      param={
                        route?.params?.hotel_id ? route?.params : param?.data
                      }
                      values={values}
                      screen={screen}
                      // touched={touched} errors={errors}
                      handleChange={handleChange}
                      setFieldValue={setFieldValue}
                      handleSubmit={handleSubmit}
                      getTimestampInMilliSeconds={getTimestampInMilliSeconds}
                    />
                  )}
                </View>
              </>
            )}
          </Formik>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default FeedList;
