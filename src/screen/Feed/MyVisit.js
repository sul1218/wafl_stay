import React, {useRef, useState} from 'react';
import {
  View,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StatusBar,
  Platform,
} from 'react-native';
import _ from 'lodash';
import {useTranslation} from 'react-i18next';
import searchStyles from '../../assets/styles/search';
import {useSelector} from 'react-redux';
import layoutStyles from '../../assets/styles/layout';
import feedListStyles from '../../assets/styles/feedList'; //list styles

import Header from '../../components/Inc/HeaderComponent'; //hearder
import Text from '../../components/Inc/TextComponent'; //font
import {BASE_URL} from '../../config';
import axios from 'axios';
import FastImage from 'react-native-fast-image';

const MyVisit = ({navigation, route}) => {
  const {loginUser} = useSelector(state => state.user);
  const {t, i18n} = useTranslation();
  const selectedLanguageCode = i18n.language;
  const [List, setList] = useState(null);
  const [HotelId, setHotelId] = useState('');
  const [HotelName, setHotelName] = useState('');
  const [HotelAddr, setHotelAddr] = useState('');
  const [HotelSEQ, setHotelSEQ] = useState('');
  const [ResvSEQ, setResvSEQ] = useState('');
  const [searchText, setSearchText] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const screen = route?.params?.screen ? route?.params?.screen : route?.params;

  function getTimestampInMilliSeconds() {
    return Math.floor(Date.now());
  }

  function choiceHotel(id, name, addr, seq1, seq2) {
    setHotelId(id);
    setHotelName(name);
    setHotelAddr(addr);
    setHotelSEQ(seq1);
    setResvSEQ(seq2);
  }

  function changeText(text) {
    text === '' ? (setShowSearch(false), setList()) : setShowSearch(true);

    setSearchText(text);
    fetchAutoSearch(text);
  }

  const fetchAutoSearch = useRef(
    _.debounce(text => getList(text), 1000),
  ).current;

  async function getList(search_word) {
    try {
      if (search_word) {
        let config = {
          method: 'get',
          maxBodyLength: Infinity,
          url: `${BASE_URL}/feed/search/hotel?search_word=${search_word}`,
          headers: {
            'x-ncp-apigw-timestamp': `${getTimestampInMilliSeconds()}`,
            'Content-Type': 'application/x-www-form-urlencoded',
            Authorization: `Bearer ${loginUser.accessToken}`,
            lang_cd: selectedLanguageCode,
          },
        };

        await axios
          .request(config)
          .then(response => {
            if (response.data.messageCode === 200) {
              const res = JSON.stringify(response);
              const {data, messageCode, messageString} = response.data;
              if (messageCode === 200) {
                const {dataList, totalCnt} = data;
                setList(dataList);
              }
            }
          })
          .catch(error => {
            console.log(error);
          });
      }
    } catch (e) {
      console.log(e);
    }
  }

  const inputRef = useRef();

  const renderHeader = () => {
    return (
      <>
        {/*search*/}
        <TouchableOpacity
          style={feedListStyles.searchAreaMT10}
          onPress={() => inputRef.current.focus()}>
          <TextInput
            ref={inputRef}
            value={searchText}
            onChangeText={text => changeText(text)}
            placeholder={t('common:hotelName')}
            placeholderTextColor={'#999'}
            style={{color: '#000', width: '90%'}}
            multiline={true}
            blurOnSubmit={true}
            onSubmitEditing={() => getList(searchText)}
          />
          <TouchableOpacity onPress={() => getList(searchText)}>
            <FastImage
              source={require('../../assets/img/icon_search_black.png')}
              style={feedListStyles.iconSerch}
            />
          </TouchableOpacity>
        </TouchableOpacity>
      </>
    );
  };

  if (Platform.OS === 'android') {
    StatusBar.setBackgroundColor('#000');
    // StatusBar.setTranslucent(false);
    StatusBar.setBarStyle('light-content');
  }

  return (
    <SafeAreaView style={[layoutStyles.container, layoutStyles.containerBlack]}>
      <StatusBar
        translucent={false}
        backgroundColor={'#000'}
        barStyle={'light-content'}
      />
      <View style={layoutStyles.container}>
        <Header title={t('common:historyHotelVisited')} />
        {renderHeader()}
        <ScrollView>
          <View style={[layoutStyles.centerPadding]}>
            {List && showSearch
              ? List.map((el, index) => {
                  console.log('xx---', el);
                  return (
                    // <TouchableOpacity
                    //   key={index}
                    //   onPress={() =>
                    //     // choiceHotel(
                    //     //   el.hotel_id,
                    //     //   el.hotel_name,
                    //     //   el.hotel_addr,
                    //     //   el.hotel_seq,
                    //     //   el.resv_seq,
                    //     // )
                    //     // console.log('el :', el)
                    //     navigation.navigate('Upload', {
                    //       hotel_id: el.hotel_id ? el.hotel_id : el.expd_hotel_id,
                    //       hotel_name: el.hotel_name,
                    //       hotel_addr: el.hotel_addr
                    //         ? el.hotel_addr
                    //         : selectedLanguageCode === 'ko'
                    //         ? el.hotel_addr1_kr
                    //         : el.hotel_addr1_en,
                    //       hotel_seq: el.hotel_seq,
                    //       resv_seq: el.resv_seq ? el.resv_seq : 0,
                    //     })
                    //   }>
                    //   <View style={feedVStyles.visitHotel}>
                    //     <View style={feedVStyles.visitHotelWrap}>
                    //       <FastImage
                    //         source={require('../../assets/img/icon_map_gray.png')}
                    //         style={feedVStyles.visitHotelIcon}
                    //       />
                    //       <Text style={feedVStyles.visitHotelName}>
                    //         {el.hotel_name}
                    //       </Text>
                    //     </View>
                    //     <Text style={feedVStyles.visitHotelAdderss}>
                    //       {el.hotel_addr}
                    //     </Text>
                    //   </View>
                    // </TouchableOpacity>
                    <View style={[searchStyles.searchRenderMain]}>
                      <TouchableOpacity
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          paddingVertical: 2,
                          width: '100%',
                        }}
                        onPress={() =>
                          // route?.params?.edit && screen === 'Main'
                          //   ? navigation.navigate('FeedUpdate', {
                          //       hotel_id: el.hotel_id
                          //         ? el.hotel_id
                          //         : el.expd_hotel_id,
                          //       hotel_name: el.hotel_name,
                          //       hotel_addr: el.hotel_addr
                          //         ? el.hotel_addr
                          //         : selectedLanguageCode === 'ko'
                          //         ? el.hotel_addr1_kr
                          //         : el.hotel_addr1_en,
                          //       hotel_seq: el.hotel_seq,
                          //       resv_seq: el.resv_seq ? el.resv_seq : 0,
                          //       screen: screen,
                          //     })
                          //   : route?.params?.edit && screen === 'Feed'
                          //   ? navigation.navigate('FeedUpdate', {
                          //       hotel_id: el.hotel_id
                          //         ? el.hotel_id
                          //         : el.expd_hotel_id,
                          //       hotel_name: el.hotel_name,
                          //       hotel_addr: el.hotel_addr
                          //         ? el.hotel_addr
                          //         : selectedLanguageCode === 'ko'
                          //         ? el.hotel_addr1_kr
                          //         : el.hotel_addr1_en,
                          //       hotel_seq: el.hotel_seq,
                          //       resv_seq: el.resv_seq ? el.resv_seq : 0,
                          //       screen: screen,
                          //     })
                          //   : route?.params?.edit && screen === 'MyActivity'
                          //   ? navigation.navigate('FeedUpdate', {
                          //       hotel_id: el.hotel_id
                          //         ? el.hotel_id
                          //         : el.expd_hotel_id,
                          //       hotel_name: el.hotel_name,
                          //       hotel_addr: el.hotel_addr
                          //         ? el.hotel_addr
                          //         : selectedLanguageCode === 'ko'
                          //         ? el.hotel_addr1_kr
                          //         : el.hotel_addr1_en,
                          //       hotel_seq: el.hotel_seq,
                          //       resv_seq: el.resv_seq ? el.resv_seq : 0,
                          //       screen: screen,
                          //     })
                          //   :
                          screen === 'Main'
                            ? navigation.navigate(
                                route?.params?.edit
                                  ? 'FeedUpdate'
                                  : 'UploadMain',
                                {
                                  hotel_id: el.hotel_id
                                    ? el.hotel_id
                                    : el.expd_hotel_id,
                                  hotel_name: el.hotel_name,
                                  hotel_addr: el.hotel_addr
                                    ? el.hotel_addr
                                    : selectedLanguageCode === 'ko'
                                    ? el.hotel_addr1_kr
                                    : el.hotel_addr1_en,
                                  hotel_seq: el.hotel_seq,
                                  resv_seq: el.resv_seq ? el.resv_seq : 0,
                                  screen: screen,
                                },
                              )
                            : screen === 'Feed'
                            ? navigation.navigate(
                                route?.params?.edit ? 'FeedUpdate' : 'Upload',
                                {
                                  hotel_id: el.hotel_id
                                    ? el.hotel_id
                                    : el.expd_hotel_id,
                                  hotel_name: el.hotel_name,
                                  hotel_addr: el.hotel_addr
                                    ? el.hotel_addr
                                    : selectedLanguageCode === 'ko'
                                    ? el.hotel_addr1_kr
                                    : el.hotel_addr1_en,
                                  hotel_seq: el.hotel_seq,
                                  resv_seq: el.resv_seq ? el.resv_seq : 0,
                                  screen: screen,
                                },
                              )
                            : screen === 'MyActivity'
                            ? navigation.navigate(
                                route?.params?.edit
                                  ? 'FeedUpdate'
                                  : 'UploadActivity',
                                {
                                  hotel_id: el.hotel_id
                                    ? el.hotel_id
                                    : el.expd_hotel_id,
                                  hotel_name: el.hotel_name,
                                  hotel_addr: el.hotel_addr
                                    ? el.hotel_addr
                                    : selectedLanguageCode === 'ko'
                                    ? el.hotel_addr1_kr
                                    : el.hotel_addr1_en,
                                  hotel_seq: el.hotel_seq,
                                  resv_seq: el.resv_seq ? el.resv_seq : 0,
                                  screen: screen,
                                },
                              )
                            : screen === 'Reserve'
                            ? navigation.navigate('ReserveUpload', {
                                hotel_id: el.hotel_id
                                  ? el.hotel_id
                                  : el.expd_hotel_id,
                                hotel_name: el.hotel_name,
                                hotel_addr: el.hotel_addr
                                  ? el.hotel_addr
                                  : selectedLanguageCode === 'ko'
                                  ? el.hotel_addr1_kr
                                  : el.hotel_addr1_en,
                                hotel_seq: el.hotel_seq,
                                resv_seq: el.resv_seq ? el.resv_seq : 0,
                                screen: screen,
                              })
                            : null
                        }>
                        <View style={{width: '10%'}}>
                          <FastImage
                            source={require('../../assets/img/cate_hotel.png')}
                            style={{width: 25, height: 25}}
                          />
                        </View>
                        <View
                          style={{
                            borderBottomWidth: 1,
                            borderColor: '#D3D3D3',
                            width: '90%',
                            paddingVertical: 8,
                            marginBottom: 10,
                            paddingBottom: 8,
                          }}>
                          <Text
                            style={[
                              searchStyles.searchRenderTextMain,

                              {fontWeight: 'bold'},
                            ]}>
                            {el?.hotel_name}
                          </Text>

                          <Text
                            style={[
                              searchStyles.searchRenderTextMain,

                              {marginTop: 3},
                            ]}>
                            {el?.hotel_addr1_en}
                          </Text>
                        </View>
                      </TouchableOpacity>
                    </View>
                  );
                })
              : null}
          </View>
        </ScrollView>
        {/* <ButtonComponent
        style={[
          buttonStyles.bgBlue,
          buttonStyles.btnBdrNone,
          feedVStyles.UploadBottom,
        ]}
        onPress={() =>
          navigation.navigate('Upload', {
            hotel_id: HotelId,
            hotel_name: HotelName,
            hotel_addr: HotelAddr,
            hotel_seq: HotelSEQ,
            resv_seq: ResvSEQ,
          })
        }>
        <Text style={[buttonStyles.fontWhite]}>
          {t('common:selectionDone')}
        </Text>
      </ButtonComponent> */}
      </View>
    </SafeAreaView>
  );
};

export default MyVisit;
