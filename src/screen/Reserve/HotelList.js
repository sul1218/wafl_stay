import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  SafeAreaView,
  TouchableOpacity,
  FlatList,
  Modal,
  Dimensions,
  Platform,
  Alert,
  Animated,
  StatusBar,
  StyleSheet,
} from 'react-native';
import moment from 'moment';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import layoutStyles from '../../assets/styles/layout';
import reserveStyles from '../../assets/styles/reserve'; //list styles
import textStyles from '../../assets/styles/text';
import Header from '../../components/Inc/HeaderComponent'; //hearder
import Text from '../../components/Inc/TextComponent'; //font
import ButtonTop from '../../components/Inc/ButtonTop';
import RenderHotelList from './components/renderHotelList';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import {Var} from '../../assets/styles/var';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Room from '../Search/Room';
import Calendar from '../Search/Date';
import {HotelEnums} from '../Search/constants';
import {hotelSearchCreators} from '../Search/redux/hotelSearch.action';
import Filter from '../Search/Filter';
import HotelMap from '../Search/HotelMap';
import Location from '../Search/Location';
import searchStyles from '../../assets/styles/search';
import buttonStyles from '../../assets/styles/button';
import HotelListLoader from '../../components/skeltonLoaders/hotelListLoader';
import {getUniqueId, handleSelectedFilter} from '../Search/utils';

const HotelListPage = ({navigation, route}) => {
  const location = route?.params;
  const {t, i18n} = useTranslation();
  const dispatch = useDispatch();
  const height = Dimensions.get('window').height;
  const selectedLanguageCode = i18n.language;
  const [modalVisible, setModalVisible] = useState(false);
  const [calenderVisible, setCalenderVisible] = useState(false);
  const [modalVisibleFilter, setmodalVisibleFilter] = useState(false);
  const [mapVisible, setMapVisible] = useState(false);
  const [locationVisible, setLocationVisible] = useState(false);
  const [fetchHotels, setFetchHotels] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState([]);
  const [page, setPage] = useState(1);
  const [componentVisible, setComponentVisible] = useState(false);
  const [fliterLocation, setFliterLocation] = useState({
    latitude: '',
    longitude: '',
  });
  const five_days_later = moment().add(5, 'd').format('YYYY-MM-DD');
  const six_days_later = moment().add(6, 'd').format('YYYY-MM-DD');
  const {
    hotelsList,
    hotelsListResponse,
    quickSearchFilters,
    searchFilters,
    checkInDat,
    checkOutDat,
    rooms,
    paramsForSearch,
  } = useSelector(state => state?.hotelsList);

  const {hotelsListLoading} = useSelector(state => state?.loadingStates);

  const scrollRef = useRef(null); // Create scrollRef constant

  const scrollTop = () => {
    scrollRef.current
      ? scrollRef.current.scrollToOffset({offset: 0, animated: true})
      : null;
  };

  useEffect(() => {
    dispatch(hotelSearchCreators.filtersList(selectedLanguageCode));
  }, []);

  useEffect(() => {
    dispatch(hotelSearchCreators.quickFilters(selectedLanguageCode));

    checkInDat
      ? null
      : dispatch(
          hotelSearchCreators.checkInDate(
            new Date(`${five_days_later}`).toISOString().split('T')[0],
          ),
        );

    checkOutDat
      ? null
      : dispatch(
          hotelSearchCreators.checkOutDate(
            new Date(`${six_days_later}`).toISOString().split('T')[0],
          ),
        );
  }, []);
  useEffect(() => {
    hotelSearchDispatch();
  }, [fetchHotels]);

  const hotelSearchDispatch = async () => {
    try {
      const uniqueId = await getUniqueId();
      dispatch(
        hotelSearchCreators.filterHotel({
          api_body: makeObject(),
          var: {
            per_page: 10,
            cur_page: 1,
            sort_by: encodeURIComponent(JSON.stringify(HotelEnums?.Best)),
            filter: selectedFilter,
          },
          lang: selectedLanguageCode,
          device_id: uniqueId,
          concat: false,
        }),
      );
    } catch (error) {
      console.log('Error:', error);
      // Handle the error
    }
  };

  const SearchHistoryDispatch = async () => {
    setLocationVisible(true);
    try {
      const uniqueId = await getUniqueId();
      dispatch(
        hotelSearchCreators.autoSearchHistory({
          lang: selectedLanguageCode,
          device_id: uniqueId,
        }),
      );
    } catch (error) {
      console.log('Error:', error);
      // Handle the error
    }
  };

  const checkForMainIdWithValue전체 = (dataArray, id, val) => {
    // Find the first object with the given main_id and val = '전체'
    const foundObject = dataArray.find(
      item => item.main_id === id && item.val === '전체' && val !== '전체',
    );

    const foundObj = dataArray.find(
      item => item.main_id === id && item.val === 'ALL' && val !== 'ALL',
    );

    // Return true if a matching object is found, otherwise return false
    return !!foundObject || !!foundObj;
  };

  const makeObject = () => {
    let apiObject = {
      point_type: paramsForSearch?.point_type
        ? paramsForSearch?.point_type
        : 'location',
      point_seq: paramsForSearch?.point_seq ? paramsForSearch?.point_seq : null,
      point_title: paramsForSearch?.title ? paramsForSearch?.title : '',
      latitude: fliterLocation.latitude
        ? fliterLocation.latitude
        : paramsForSearch?.latitude
        ? paramsForSearch?.latitude
        : location?.currentLatitude,
      longitude: fliterLocation.longitude
        ? fliterLocation.longitude
        : paramsForSearch?.longitude
        ? paramsForSearch?.longitude
        : location?.currentLongitude,
      check_in: checkInDat
        ? checkInDat
        : new Date(`${five_days_later}`).toISOString().split('T')[0],
      check_out: checkOutDat
        ? checkOutDat
        : new Date(`${six_days_later}`).toISOString().split('T')[0],
      occupancy: rooms,
      add_conditions: selectedFilter.reduce((obj, item) => {
        if (obj[item?.main_id]) {
          // If main_id already exists in the object, add the value to the existing array
          obj[item.main_id].push(item.value);
        } else {
          // If main_id doesn't exist, create a new array with the value
          obj[item.main_id] = [item.value];
        }
        return obj;
      }, {}),
    };
    return apiObject;
  };
  const check = value => {
    return selectedFilter.some(obj => obj?.sub_Id === value);
  };

  const renderQuickFilter = ({item}) => {
    return (
      <View>
        <Text style={reserveStyles.contTit}>{item?.title}</Text>
        <View style={[reserveStyles.tagWrap]}>
          {item?.id === 'hotel_theme' ? (
            <View>
              <View style={layoutStyles.filtersContainer}>
                {searchFilters[3]?.data?.map(ent => {
                  return (
                    <TouchableOpacity
                      disabled={
                        checkForMainIdWithValue전체(
                          selectedFilter,
                          `${item?.id}s`,
                          ent?.value,
                        )
                          ? true
                          : false
                      }
                      onPress={() => {
                        handleSelectedFilter(
                          ent?.id,
                          `${item?.id}s`,
                          selectedFilter,
                          setSelectedFilter,
                          item?.data_type,
                          ent?.value,
                        ),
                          setFetchHotels(!fetchHotels);
                      }}
                      style={[
                        searchStyles.btnOption,
                        {
                          alignItems: 'center',
                          backgroundColor: checkForMainIdWithValue전체(
                            selectedFilter,
                            `${item?.id}s`,
                            ent?.value,
                          )
                            ? '#eee'
                            : check(`${item?.id}s` + ent?.id)
                            ? 'blue'
                            : '#fff',
                          borderColor: checkForMainIdWithValue전체(
                            selectedFilter,
                            `${item?.id}s`,
                            ent?.value,
                          )
                            ? '#eee'
                            : check(`${item?.id}s` + ent?.id)
                            ? 'blue'
                            : '#d8d3d3',
                        },
                      ]}>
                      <Text
                        style={[
                          buttonStyles.font13,
                          {
                            color: checkForMainIdWithValue전체(
                              selectedFilter,
                              `${item?.id}s`,
                              ent?.value,
                            )
                              ? 'grey'
                              : check(`${item?.id}s` + ent?.id)
                              ? 'white'
                              : 'black',
                          },
                        ]}>
                        {ent?.value}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          ) : (
            item?.data.map(subItem => (
              <TouchableOpacity
                onPress={() => {
                  handleSelectedFilter(
                    subItem?.id,
                    item?.id,
                    selectedFilter,
                    setSelectedFilter,
                    item?.data_type,
                  );

                  if (
                    fliterLocation.latitude === subItem.latitude &&
                    fliterLocation.longitude === subItem.longitude
                  ) {
                    setFliterLocation({latitude: '', longitude: ''});
                  } else {
                    setFliterLocation({
                      latitude: subItem.latitude,
                      longitude: subItem.longitude,
                    });
                  }

                  setFetchHotels(!fetchHotels);
                }}
                style={[
                  reserveStyles.quickFilter,
                  check(item?.id + subItem?.id)
                    ? reserveStyles.tagItemActive
                    : null,
                ]}>
                <Text
                  style={[
                    reserveStyles.tagItemTxt,
                    check(item?.id + subItem?.id)
                      ? reserveStyles.tagItemTxtActive
                      : reserveStyles.tagItemTxtInActive,
                  ]}>
                  {subItem?.value}
                </Text>
              </TouchableOpacity>
            ))
          )}
        </View>
      </View>
    );
  };

  const viewRef = useRef(null);
  const [viewHeight, setViewHeight] = useState(0);

  const renderHeader = () => {
    return (
      <View style={{backgroundColor: '#fff'}}>
        <View style={[layoutStyles.centerPadding, reserveStyles.secWrap]}>
          <FlatList
            keyExtractor={(item, index) => index.toString()}
            data={quickSearchFilters}
            renderItem={renderQuickFilter}
            showsVerticalScrollIndicator={false}
          />
        </View>
      </View>
    );
  };

  const renderFooter = () => {
    const onEndReached = async () => {
      try {
        const uniqueId = await getUniqueId();
        dispatch(
          hotelSearchCreators.filterHotel({
            api_body: makeObject(),
            var: {
              per_page: 10,
              cur_page: page + 1,
              sort_by: encodeURIComponent(JSON.stringify(HotelEnums?.Best)),
            },
            lang: selectedLanguageCode,
            device_id: uniqueId,
            concat: true,
          }),
        );
        setPage(page + 1);
      } catch (error) {
        console.log('Error:', error);
        // Handle the error
      }
    };
    return (
      <View style={layoutStyles.hotelListFooter}>
        {hotelsList?.length > 0 ? (
          <FlatList
            keyExtractor={(item, index) => index.toString()} //Add this line
            data={hotelsListLoading && page == 1 ? null : hotelsList}
            numColumns={2}
            renderItem={({item, index}) => (
              <RenderHotelList item={item} index={index} route={'Main'} />
            )}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={page === 1 ? <HotelListLoader /> : null}
            onEndReachedThreshold={0.1}
            onEndReached={() => {
              hotelsListResponse?.pageCnt === page ? null : onEndReached();
            }}
            ListFooterComponent={page > 1 ? <HotelListLoader /> : null}
          />
        ) : hotelsListLoading ? (
          <HotelListLoader />
        ) : (
          <View style={{alignItems: 'center'}}>
            <Text style={{fontSize: 16}}>{t('common:noAvailableHotels')}</Text>
          </View>
        )}
      </View>
    );
  };

  const scrollY = new Animated.Value(0);
  const HEIGHT = 300;
  useEffect(() => {
    if (viewRef.current) {
      viewRef.current.measure((x, y, width, height, pageX, pageY) => {
        setViewHeight(height);
      });
    }
  }, []);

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
        <Animated.FlatList
          ref={scrollRef}
          keyExtractor={index => index.toString()} //Add this line
          data={[]}
          renderItem={null}
          collapsable={false}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={renderHeader()}
          ListFooterComponent={renderFooter()}
          contentContainerStyle={{
            paddingTop: Platform.OS === 'android' ? HEIGHT - 50 : HEIGHT - 50,
          }}
          scrollEventThrottle={16}
          onScroll={Animated.event(
            [{nativeEvent: {contentOffset: {y: scrollY}}}],
            {
              useNativeDriver: true,
              listener: event => {
                const {contentOffset} = event.nativeEvent;
                const newScrollAmount = contentOffset.y; // Assuming vertical scroll

                newScrollAmount < 0 && Platform.OS === 'ios'
                  ? setComponentVisible(true)
                  : setComponentVisible(false);
              },
            },
          )}
        />
        <Animated.View
          style={[
            styles.searchBarWrapper,

            {
              transform: componentVisible
                ? ''
                : [
                    {
                      translateY: Animated.diffClamp(
                        scrollY,
                        -10,
                        HEIGHT,
                      ).interpolate({
                        inputRange: [0, HEIGHT],
                        outputRange: [0, -HEIGHT],
                        extrapolate: 'clamp',
                      }),
                    },
                  ],
            },
          ]}>
          <Header title={t('common:hotelReservation')} />
          <View style={layoutStyles.unScrolledheaderView}>
            <TouchableOpacity
              style={layoutStyles.headerComp}
              onPress={() => {
                SearchHistoryDispatch();
              }}>
              <Ionicons name="ios-location-sharp" size={22} color="#000" />
              <View style={{marginLeft: 10}}>
                <Text style={textStyles.searchPropsText}>
                  {t('common:location')}
                </Text>

                <Text>
                  {paramsForSearch?.title
                    ? paramsForSearch?.title
                    : t('common:currentLocation')}
                </Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              style={layoutStyles.headerComp}
              onPress={() => setCalenderVisible(true)}>
              <Ionicons name="calendar-sharp" size={22} color="#000" />
              <View style={{marginLeft: 10}}>
                <Text style={textStyles.searchPropsText}>
                  {t('common:checkInOut')}
                </Text>

                <Text>
                  {checkInDat} ~ {checkOutDat}
                </Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              style={layoutStyles.headerComp}
              onPress={() => setModalVisible(!modalVisible)}>
              <FontAwesome5 name="user-alt" size={22} color="#000" />
              <View style={{marginLeft: 10}}>
                <Text style={textStyles.searchPropsText}>
                  {t('common:rooms')}
                </Text>
                <Text>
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
              </View>
            </TouchableOpacity>
          </View>
        </Animated.View>
        <ButtonTop
          onPress={() => scrollTop()}
          style={{position: 'absolute', bottom: 55, right: Var.pdH, zIndex: 2}}
        />
        <View style={reserveStyles.bottomTabContainer}>
          <TouchableOpacity
            style={reserveStyles.bottomTabLeftContainer}
            onPress={() => {
              hotelsListLoading
                ? Alert.alert(
                    t('common:alert'),
                    t('common:waitForData'),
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
                : hotelsList?.length === 0 || hotelsList === undefined
                ? Alert.alert(
                    t('common:alert'),
                    t('common:nolocationNohotels'),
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
                : setMapVisible(true);
            }}>
            <Ionicons name={'md-map-sharp'} size={20} color={'#000'} />
            <Text style={reserveStyles.tabText}>{t('common:map')}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              reserveStyles.bottomTabRightContainer,
              {
                backgroundColor: selectedFilter.length > 0 ? '#94C11E' : '#fff',
                borderColor: selectedFilter.length > 0 ? '#94C11E' : '#000',
              },
            ]}
            onPress={() => setmodalVisibleFilter(true)}>
            <MaterialIcons
              name={'filter-alt'}
              size={20}
              color={selectedFilter.length > 0 ? '#fff' : '#000'}
            />
            <Text
              style={[
                reserveStyles.tabText,
                {
                  color: selectedFilter.length > 0 ? '#fff' : '#000',
                },
              ]}>
              {t('common:filter')}
            </Text>
          </TouchableOpacity>
        </View>

        <Modal
          animationType="slide"
          transparent={true}
          visible={
            modalVisible ||
            calenderVisible ||
            mapVisible ||
            modalVisibleFilter ||
            locationVisible
          }
          onRequestClose={() => {
            if (modalVisible) {
              setModalVisible(!modalVisible);
            } else if (calenderVisible) {
              setCalenderVisible(!calenderVisible);
            } else if (mapVisible) {
              setMapVisible(!mapVisible);
            } else if (locationVisible) {
              setLocationVisible(!locationVisible);
            } else {
              setmodalVisibleFilter(!modalVisibleFilter);
            }
          }}>
          <View
            style={{
              width: '100%',
              height: height,
              justifyContent: 'flex-end',
            }}>
            <View
              style={{
                width: '100%',
                height: Platform.OS === 'android' ? height : height - 50,

                borderTopStartRadius: 20,
                borderTopEndRadius: 20,
              }}>
              {calenderVisible ? (
                <Calendar
                  title={t('common:checkInOut')}
                  setCalenderVisible={setCalenderVisible}
                  fetchHotels={fetchHotels}
                  setFetchHotels={setFetchHotels}
                />
              ) : null}
              {modalVisible ? (
                <Room
                  modalVisible={modalVisible}
                  setModalVisible={setModalVisible}
                  title={t('common:roomPeople')}
                  fetchHotels={fetchHotels}
                  setFetchHotels={setFetchHotels}
                />
              ) : null}
              {mapVisible ? <HotelMap setMapVisible={setMapVisible} /> : null}
              {modalVisibleFilter ? (
                <Filter
                  setmodalVisibleFilter={setmodalVisibleFilter}
                  selectedFilter={selectedFilter}
                  setSelectedFilter={setSelectedFilter}
                  fetchHotels={fetchHotels}
                  setFetchHotels={setFetchHotels}
                  title={t('common:filter')}
                />
              ) : null}
              {locationVisible ? (
                <Location
                  setLocationVisible={setLocationVisible}
                  title={t('common:enterDestination')}
                  fetchHotels={fetchHotels}
                  setFetchHotels={setFetchHotels}
                  location={location}
                />
              ) : null}
            </View>
          </View>
        </Modal>
      </View>
    </SafeAreaView>
  );
};

export default HotelListPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  box: {
    height: 200,
    margin: 5,
    paddingVertical: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 10,
      height: 5,
    },
    shadowOpacity: 0.5,
    shadowRadius: 5,
  },
  title: {
    fontSize: 24,
  },
  searchBarWrapper: {
    // borderWidth: 0.2,
    borderColor: '#777',
    // margin: 5,
    // borderRadius: 10,
    position: 'absolute',
    // flexDirection: 'row',
    width: '100%',
    // alignItems: 'center',
    top: 0,
    left: 0,
    right: 0,
    overflow: 'hidden',
    backgroundColor: 'white',
    elevation: 3,
  },
  searchBar: {
    flex: 1,
    padding: 10,
    fontSize: 18,
  },
  menuIcon: {
    marginLeft: 20,
    fontSize: 18,
    color: '#333',
  },
  profileImageWrapper: {
    height: 36,
    width: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    borderWidth: 0.1,
    borderColor: '#777',
  },
  profileImage: {
    flex: 1,
    height: 32,
    width: 32,
    borderRadius: 16,
  },
});
