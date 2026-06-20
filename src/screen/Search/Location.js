import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  FlatList,
  StyleSheet,
  ScrollView,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import _ from 'lodash';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {hotelSearchCreators} from './redux/hotelSearch.action';
import RenderSearchMain from '../main/components/renderSearchMain';
import ModalHeader from './components/modalHeader';
import {useNavigation} from '@react-navigation/native';
import ReviewsLoader from '../../components/skeltonLoaders/reviewLoader';

const Location = props => {
  const {
    setLocationVisible,
    fetchHotels,
    setFetchHotels,
    location,
    onMain,
    handleSearch,
  } = props;

  const {autoSearch, autoSearchHistory} = useSelector(
    state => state?.hotelsList,
  );
  const {searchHistoryLoading} = useSelector(state => state?.loadingStates);
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const [toggleTitle, setToggleTitle] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchText, setSearchText] = useState('');
  const inputRef = useRef(null);
  const {t, i18n} = useTranslation();
  const selectedLanguageCode = i18n.languages;
  function changeText(text) {
    text === '' ? setShowSearch(false) : setShowSearch(true);

    setSearchText(text);
    text === '' ? null : fetchAutoSearch(text);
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
  const handleButtonClick = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };
  useEffect(() => {
    setTimeout(() => {
      handleButtonClick();
    }, 100);
  }, []);

  const handleSuggestion = () => {
    setToggleTitle(true);
    dispatch(hotelSearchCreators.clearAutoSearchState());
  };

  console.log('autoSearch :', autoSearch);
  return (
    <ScrollView style={styles.container}>
      <ModalHeader title={props?.title} setModal={props?.setLocationVisible} />
      <View style={styles.searchInput}>
        <Ionicons name="ios-location-sharp" size={22} color="#A9A9A9" />
        <View style={styles.searchTextInput}>
          <TextInput
            ref={inputRef}
            style={{height: 50, color: '#000'}}
            onFocus={handleSuggestion}
            value={searchText}
            onChangeText={text => changeText(text)}
            placeholder={t('common:enterDestination')}
          />
          {/* <Text
            onPress={() => {
              setToggleTitle(true), handleButtonClick();
            }}
            style={{
              position: 'absolute',
              bottom: toggleTitle ? 15 : 0,
              fontSize: toggleTitle ? 11 : 14,
            }}>
            {t('common:enterDestination')}
          </Text> */}
        </View>
      </View>
      <TouchableOpacity
        onPress={() => {
          onMain ? handleSearch() : setFetchHotels(!fetchHotels),
            setLocationVisible(false);
          dispatch(
            hotelSearchCreators.searchParams({
              titleToDisplay: t('common:currentLocation'),
              desc: '',
              point_type: 'location',
              latitude: location?.currentLatitude,
              longitude: location?.currentLongitude,
            }),
          );
        }}>
        <Text style={styles.defaultSearch}>{t('common:currentLocation')}</Text>
      </TouchableOpacity>

      <FlatList
        data={showSearch ? autoSearch : []}
        showsVerticalScrollIndicator={false}
        renderItem={({item, index}) => (
          <RenderSearchMain
            item={item}
            onMain={onMain}
            locationParams={location}
            setSearchText={setSearchText}
            setShowSearch={setShowSearch}
            fetchHotels={fetchHotels}
            setFetchHotels={setFetchHotels}
            setLocationVisible={setLocationVisible}
            containerStyle={[
              styles.searchSuggestions,
              {marginTop: index === 0 ? 20 : 0},
            ]}
            textStyle={{color: '#000'}}
          />
        )}
      />
      <View style={{paddingBottom: 30}}>
        <Text style={[styles.defaultSearch, {color: '#000', marginTop: 10}]}>
          {t('common:recentSearchs')}
        </Text>
        <FlatList
          data={searchHistoryLoading ? [] : autoSearchHistory}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            searchHistoryLoading ? (
              <View style={{paddingHorizontal: 20}}>
                <ReviewsLoader />
              </View>
            ) : null
          }
          renderItem={({item, index}) =>
            index < 5 ? (
              <RenderSearchMain
                item={item}
                onMain={onMain}
                locationParams={location}
                setSearchText={setSearchText}
                setShowSearch={setShowSearch}
                fetchHotels={fetchHotels}
                setFetchHotels={setFetchHotels}
                setLocationVisible={setLocationVisible}
                containerStyle={[
                  styles.searchSuggestions,
                  {marginTop: index === 0 ? 10 : 0},
                ]}
                textStyle={{color: '#000'}}
                searchHistory={true}
              />
            ) : null
          }
        />
      </View>
    </ScrollView>
  );
};

export default Location;

const styles = StyleSheet.create({
  container: {backgroundColor: '#fff'},
  searchInput: {
    width: '90%',
    borderWidth: 1,
    borderColor: 'blue',
    alignSelf: 'center',
    marginVertical: 20,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 3,
    height: 50,
  },
  searchTextInput: {width: '90%', marginLeft: 7},
  defaultSearch: {
    width: '90%',
    alignSelf: 'center',
    fontWeight: 'bold',
    color: 'blue',
  },
  searchSuggestions: {
    borderColor: '#D3D3D3',
    width: '90%',
    alignSelf: 'center',
  },
});
