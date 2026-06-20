import React, {useState, useEffect, useRef} from 'react';
import {
  View,
  TextInput,
  SafeAreaView,
  TouchableOpacity,
  ActivityIndicator,
  FlatList,
  Alert,
  StatusBar,
  Platform
} from 'react-native';
import _ from 'lodash';
import {useDispatch, useSelector} from 'react-redux';
import layoutStyles from '../../assets/styles/layout';
import formStyles from '../../assets/styles/form';
import buttonStyles from '../../assets/styles/button';
import searchStyles from '../../assets/styles/search';
import Text from '../../components/Inc/TextComponent';
import Header from '../../components/Inc/HeaderComponent';
import ButtonComponent from '../../components/Inc/ButtonComponent';
import Dropdown from '../../components/Inc/Dropdown'; //select box
import {hotelSearchCreators} from './redux/hotelSearch.action';
import {handleToggle, handleSelectedFilter} from './utils';
import {HotelEnums} from './constants';
import {useTranslation} from 'react-i18next';
import RenderSearchMain from '../main/components/renderSearchMain';
import HotelSearchFiltersLoader from '../../components/skeltonLoaders/hotelSearchFiltersLoader';
import HotelCitiesLoader from '../../components/skeltonLoaders/hotelCitiesLoader';
import CitiesNotAvailable from './components/citiesNotAvailable';
import {getNextFiveDays} from './utils';
import moment from 'moment';
import FastImage from 'react-native-fast-image';

// 호텔검색
const Hotel = ({navigation, route}) => {
  // Variables
  const dispatch = useDispatch();

  const five_days_later = moment().add(5, 'd').format('YYYY-MM-DD');
  const six_days_later = moment().add(6, 'd').format('YYYY-MM-DD');

  const {countries, cities, autoSearch, searchFilters} = useSelector(
    state => state?.hotelsList,
  );
  const {
    hotelsListLoading,
    hotelSearchFiltersLoading,
    hotelSearchCitiesLoading,
  } = useSelector(state => state?.loadingStates);
  const {t, i18n} = useTranslation();

  // Hooks
  const [select, setSelect] = useState({
    code_nm: HotelEnums?.SelectCountry,
  });
  const selectedLanguageCode = i18n.language;
  const [rooms, setRooms] = useState([
    {
      adult: 1,
    },
  ]);
  const [currentLongitude, setCurrentLongitude] = useState('');
  const [currentLatitude, setCurrentLatitude] = useState('');
  const [selectCity, setSelectCity] = useState({});
  const [countryToggle, setCountryToggle] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [checkInSelector, setCheckInSelector] = useState(false);
  const [checkOutSelector, setCheckOutSelector] = useState(false);
  const [object, setObject] = useState({});
  const [toggles, setToggles] = useState([]);
  const [checkIn, setCheckIn] = useState(
    new Date(`${five_days_later}`).toISOString().split('T')[0],
  );
  const [checkOut, setCheckOut] = useState(
    new Date(`${six_days_later}`).toISOString().split('T')[0],
  );

  // UseEffects
  useEffect(() => {
    route?.params?.flag === 'dates'
      ? (setCheckIn(route?.params?.check_in),
        setCheckOut(route?.params?.check_out))
      : route?.params?.flag === 'rooms'
      ? setRooms(route?.params?.room)
      : route?.params?.flag === 'mainPage'
      ? (setCurrentLatitude(route?.params?.currentLatitude),
        setCurrentLongitude(route?.params?.currentLongitude))
      : null;
  }, [route?.params]);

  useEffect(() => {
    dispatch(
      hotelSearchCreators.countriesList({
        per_page: 10,
        curr_page: 1,
        code_type: 'COUNTRY',
        lang: selectedLanguageCode,
      }),
    );
    dispatch(hotelSearchCreators.filtersList(selectedLanguageCode));
  }, []);

  // Functions
  function changeText(text) {
    text === '' ? setShowSearch(false) : setShowSearch(true);

    setSearchText(text);
    fetchAutoSearch(text);
  }

  const fetchAutoSearch = useRef(
    _.debounce(
      text =>
        dispatch(
          hotelSearchCreators.autoCompleteSearch({
            word: text,
            lang: selectedLanguageCode,
          }),
        ),
      1000,
    ),
  ).current;

  const makeObject = () => {
    let apiObject = {
      point_type: object.point_type ? object.point_type : 'location',
      latitude: object.latitude ? object.latitude : currentLatitude,
      longitude: object.longitude ? object.longitude : currentLongitude,
      check_in: checkIn,
      check_out: checkOut,
      occupancy: rooms,
      add_conditions: selectedFilter.reduce(
        (obj, item) => {
          obj[item?.main_id] = item?.value;
          return obj;
        },
        {
          city_code: selectCity?.comm_code ? selectCity?.comm_code : '',

          country_code:
            select?.code_nm === HotelEnums?.SelectCountry
              ? ''
              : select?.comm_code,
        },
      ),
    };
    return apiObject;
  };
  const check = value => {
    return selectedFilter.some(obj => obj.sub_Id === value);
  };

  const handleSearch = async () => {
    if (!object.point_type && !currentLatitude && !currentLongitude) {
      Alert.alert(
        ' ',
        t('common:enterTheHotelName'),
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
    } else if (!checkIn) {
      Alert.alert(
        ' ',
        t('common:checkInDateRequired'),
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
    } else if (!checkOut) {
      Alert.alert(
        ' ',
        t('common:checkOutDateRequired'),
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
      dispatch(
        hotelSearchCreators.filterHotel({
          api_body: makeObject(),
          var: {
            per_page: encodeURIComponent(JSON.stringify(HotelEnums?.Ten)),
            cur_page: encodeURIComponent(JSON.stringify(HotelEnums?.Zero)),
            sort_by: encodeURIComponent(JSON.stringify(HotelEnums?.Best)),
          },
          lang: selectedLanguageCode,
        }),
      );
    }
  };

  const resetSearch = () => {
    setObject({});
    setSearchText('');
    setRooms([
      {
        adult: 1,
      },
    ]);
    setToggles([]),
      setSelectedFilter([]),
      setSelectCity({}),
      setCountryToggle(false);
    setSelect({
      code_nm: HotelEnums?.SelectCountry,
    });
  };

  const handleSuggestion = () => {
    dispatch(hotelSearchCreators.clearAutoSearchState());
  };

  // RenderFunctions

  const renderHeader = () => {
    return (
      <View>
        <View style={searchStyles.titleWrap}>
          <Text style={searchStyles.title}>Select Country</Text>
          <TouchableOpacity
            onPress={() => setCountryToggle(!countryToggle)}
            style={[
              searchStyles.btnToggle,
              countryToggle ? searchStyles.isActive : null,
            ]}
          />
        </View>
        {countryToggle ? (
          <View style={searchStyles.toggleContent}>
            <Dropdown
              label={select?.code_nm}
              data={countries}
              value={select}
              onSelect={value => {
                setSelect(value),
                  dispatch(
                    hotelSearchCreators.citiesList({
                      code: value?.comm_code,
                      lang: selectedLanguageCode,
                      per_page: 10,
                      curr_page: 1,
                      code_type: 'CITY',
                    }),
                  );
              }}
              style={searchStyles.countryDrop}
            />
            {hotelSearchCitiesLoading ? (
              <HotelCitiesLoader />
            ) : cities && !cities.length > 0 ? (
              <CitiesNotAvailable />
            ) : select?.code_nm != HotelEnums?.SelectCountry ? (
              cities?.map(item => {
                return (
                  <TouchableOpacity
                    onPress={() => setSelectCity(item)}
                    key={item?.sId}
                    style={[
                      searchStyles.btnOption,
                      {
                        backgroundColor:
                          selectCity?.code_nm === item?.code_nm
                            ? '#2c40ff'
                            : '#fff',
                        borderColor:
                          selectCity?.code_nm === item?.code_nm
                            ? '#2c40ff'
                            : '#d8d3d3',
                      },
                    ]}>
                    <Text
                      style={[
                        buttonStyles.font13,
                        {
                          color:
                            selectCity?.code_nm === item?.code_nm
                              ? '#fff'
                              : 'black',
                        },
                      ]}>
                      {item?.code_nm}
                    </Text>
                  </TouchableOpacity>
                );
              })
            ) : null}
          </View>
        ) : null}
      </View>
    );
  };

  const renderItem = ({item}) => {
    return (
      <View>
        <View style={searchStyles.titleWrap}>
          <Text style={searchStyles.title}>{item?.key}</Text>
          <TouchableOpacity
            onPress={() => handleToggle(item?.id, toggles, setToggles)}
            style={[
              searchStyles.btnToggle,

              toggles.includes(item?.id) ? searchStyles.isActive : null,
            ]}
          />
        </View>
        {toggles.includes(item?.id) ? (
          <View style={layoutStyles.filtersContainer}>
            {item?.data?.map(ent => {
              return (
                <TouchableOpacity
                  onPress={() =>
                    handleSelectedFilter(
                      ent?.id,
                      item?.id,
                      selectedFilter,
                      setSelectedFilter,
                    )
                  }
                  style={[
                    searchStyles.btnOption,
                    {
                      backgroundColor: check(item?.id + ent?.id)
                        ? 'blue'
                        : '#fff',
                      borderColor: check(item?.id + ent?.id)
                        ? 'blue'
                        : '#d8d3d3',
                    },
                  ]}>
                  <Text
                    style={[
                      buttonStyles.font13,
                      {color: check(item?.id + ent?.id) ? 'white' : 'black'},
                    ]}>
                    {ent?.value}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        ) : null}
      </View>
    );
  };

  if(Platform.OS === 'android'){
    StatusBar.setBackgroundColor("#000");
    // StatusBar.setTranslucent(false);
    StatusBar.setBarStyle("light-content");
  }

  return (
    <SafeAreaView style={[layoutStyles.container, layoutStyles.containerBlack]}>
      <StatusBar translucent={false} backgroundColor={"#000"} barStyle={"light-content"}/>
      <View style={layoutStyles.container}>
        <Header title={t('common:searchHotel')}>
          <TouchableOpacity
            onPress={() => resetSearch()}
            style={[buttonStyles.btnRefreshWrap]}>
            <FastImage
              source={require('../../assets/img/icon_reset.png')}
              style={buttonStyles.btnRefreshImg}
            />
            <Text style={buttonStyles.btnRefreshTxt}>{t('common:reset')}</Text>
          </TouchableOpacity>
        </Header>
        <View style={[layoutStyles.centerPadding, layoutStyles.flex1]}>
          <View style={[searchStyles.pageBottom, layoutStyles.flex1]}>
            <View style={formStyles.inputBox}>
              <Text style={formStyles.comTextLabel}>{t('common:hotelName')}</Text>
              <TextInput
                style={[formStyles.comTextInput]}
                onFocus={handleSuggestion}
                value={searchText}
                placeholder={
                  currentLatitude && currentLongitude
                    ? t('common:currentLocation')
                    : t('common:enterTheHotelName')
                }
                onChangeText={text => changeText(text)}
              />
              {/* {locationStatus !== '' ? (
                <View style={layoutStyles.margins}>
                  <Text
                    style={[formStyles.textInputComment, textStyles.alertRed]}>
                    {locationStatus}
                  </Text>
                </View>
              ) : null} */}
              {showSearch ? (
                <View
                  style={{
                    backgroundColor: '#f1f1f1',
                    height: autoSearch ? 300 : 0,
                  }}>
                  <FlatList
                    data={autoSearch}
                    renderItem={({item}) => (
                      <RenderSearchMain
                        item={item}
                        setSearchText={setSearchText}
                        setShowSearch={setShowSearch}
                        setObject={setObject}
                        textStyle={{color: 'black'}}
                      />
                    )}
                  />
                </View>
              ) : null}
            </View>
            <View style={[formStyles.inputBox]}>
              <Text style={formStyles.comTextLabel}>
                {t('common:checkIn')}~{t('common:checkOut')}
              </Text>
              <View style={buttonStyles.checkInCheckOut}>
                <View style={{width: '45%'}}>
                  <ButtonComponent
                    onPress={() => (
                      // checkInSelector
                      //   ? (navigation.navigate('Date'), setCheckInSelector(false))
                      //   : setCheckInSelector(true)
                      navigation.navigate('Date'), setCheckInSelector(false)
                    )}
                    style={[buttonStyles.bgGray, buttonStyles.btnDatePick]}
                    afterIcon={require('../../assets/img/icon_calendar.png')}
                    afterIconType={buttonStyles.btnDatePickIcon}>
                    <Text style={buttonStyles.txt}>
                      {checkInSelector ? t('common:calender') : checkIn}
                    </Text>
                  </ButtonComponent>
                  {/* {checkInSelector ? (
                    <View
                      style={[
                        buttonStyles.bgGray,
                        {width: '100%', borderRadius: 10, marginTop: 5},
                      ]}>
                      {getNextFiveDays(5).map(item => {
                        return (
                          <TouchableOpacity
                            onPress={() => {
                              setCheckIn(item), setCheckInSelector(false);
                            }}
                            style={{
                              paddingVertical: 5,
                              paddingHorizontal: 15,
                              borderBottomWidth: 2,
                              borderColor: '#fff',
                            }}>
                            <Text style={buttonStyles.txt}>{item}</Text>
                          </TouchableOpacity>
                        );
                      })}
                    </View>
                  ) : null} */}
                </View>

                <Text style={buttonStyles.ico}>~</Text>
                <View style={{width: '45%'}}>
                  <ButtonComponent
                    onPress={() =>
                      // checkOutSelector
                      //   ? (navigation.navigate('Date'),
                      //     setCheckOutSelector(false))
                      //   : setCheckOutSelector(true)
                      navigation.navigate('Date')
                    }
                    style={[buttonStyles.bgGray, buttonStyles.btnDatePick]}
                    afterIcon={require('../../assets/img/icon_calendar.png')}
                    afterIconType={buttonStyles.btnDatePickIcon}>
                    <Text style={buttonStyles.txt}>
                      {/* 체크아웃 */}
                      {checkInSelector ? t('common:calender') : checkOut}
                    </Text>
                  </ButtonComponent>
                  {checkOutSelector ? (
                    <View
                      style={[
                        buttonStyles.bgGray,
                        {width: '100%', borderRadius: 10, marginTop: 5},
                      ]}>
                      {getNextFiveDays(6).map(item => {
                        return (
                          <TouchableOpacity
                            onPress={() => {
                              setCheckOut(item), setCheckOutSelector(false);
                            }}
                            style={{
                              paddingVertical: 5,
                              paddingHorizontal: 15,
                              borderBottomWidth: 2,
                              borderColor: '#fff',
                            }}>
                            <Text style={buttonStyles.txt}>{item}</Text>
                          </TouchableOpacity>
                        );
                      })}
                    </View>
                  ) : null}
                </View>
              </View>
            </View>
            <View style={formStyles.inputBox}>
              <Text style={formStyles.comTextLabel}>
                {t('common:roomAndPeople')}
              </Text>
              <TouchableOpacity
                onPress={() => navigation.navigate('Room')}
                style={[
                  buttonStyles.bgGray,
                  buttonStyles.btnDatePick,
                  {width: '100%'},
                ]}>
                <Text style={buttonStyles.txt}>
                  {t('common:guestRoom')} {rooms.length}
                  {t('common:numOfPeople')}{' '}
                  {rooms.reduce((accumulator, obj) => {
                    Object.values(obj).forEach(value => {
                      if (typeof value === 'number') {
                        accumulator += value;
                      }
                    });
                    return accumulator;
                  }, 0)}
                  {t('common:people')}
                </Text>
              </TouchableOpacity>
            </View>
            <View style={[formStyles.inputBox, layoutStyles.flex1]}>
              <FlatList
                ListHeaderComponent={renderHeader}
                data={hotelSearchFiltersLoading ? null : searchFilters}
                renderItem={renderItem}
                keyExtractor={(item, index) => index.toString() + item?.title}
                ListEmptyComponent={
                  hotelSearchFiltersLoading === true ? (
                    <HotelSearchFiltersLoader />
                  ) : null
                }
                showsVerticalScrollIndicator={false}
              />
              <View style={layoutStyles.flatListBottom} />
            </View>
          </View>
        </View>
        <ButtonComponent
          style={[
            buttonStyles.bgBlue,
            buttonStyles.btnBdrNone,
            buttonStyles.positionBottom,
          ]}
          afterIcon={require('../../assets/img/icon_arrow_right_white.png')}
          afterIconType={buttonStyles.iconArrow}
          onPress={() => handleSearch()}>
          {hotelsListLoading ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <Text style={[buttonStyles.fontWhite]}>
              {t('common:totalOfHotels')}
            </Text>
          )}
        </ButtonComponent>
      </View>
    </SafeAreaView>
  );
};
export default Hotel;
