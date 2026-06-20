import React, {useEffect, useState, useRef} from 'react';
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
  View,
  Text,
  Platform,
} from 'react-native';
import mainStyles from '../../../../assets/styles/main';
import FastImage from 'react-native-fast-image';
import {useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {NumbersWithCommas} from '../../../../utils/functions';
import StarRating from '../../../Reserve/HotelDetail/components/HotelStarRating';
import BestHotelLoader from '../../../../components/skeltonLoaders/bestHotelLoader';
import {useNavigation} from '@react-navigation/native';

const SCREEN_WIDTH = Dimensions.get('window').width;

const BestRatedHotels = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [apiData, setApiData] = useState([]);
  const [isSelected, setIsSelected] = useState('ALL');
  const [images, setImages] = useState([]);
  const [dividen, setDividen] = useState([]);

  const [loading, setLoading] = useState(false);

  const {t, i18n} = useTranslation();
  const navigation = useNavigation();
  const flatListRef = useRef(null);
  const selectedLanguageCode = i18n.language;
  const {recentHotels, topHotel, recommedHotels, bestRatedHotels} = useSelector(
    state => state.mainPage,
  );

  useEffect(() => {
    callApi('ALL');
  }, []);

  const Item = ({item}) => (
    <TouchableOpacity
      style={[mainStyles.locationBtn]}
      // onPress={() => onBestHotels(item?.gr_code)}
      onPress={() => {
        setIsSelected(item?.gr_code);
        callApi(item.gr_code);
        setCurrentPage(0);
      }}>
      <FastImage
        source={{uri: item.gr_thumb}}
        style={[
          isSelected === item?.gr_code
            ? mainStyles.locationBtnActive
            : mainStyles.locationImg,
        ]}
      />
      <Text style={mainStyles.locationTxt}>{item.gr_name}</Text>
    </TouchableOpacity>
  );

  const renderCell = ({item, index}) => {
    return (
      <TouchableOpacity
        style={[styles.imageContainer]}
        onPress={() =>
          navigation.navigate('HDetail', {
            hotel_id: item?.hotel_id,
            screen: 'Main',
          })
        }>
        <View>
          {item?.hotel_thumb === null ? (
            <Image
              source={require('../../../../assets/img/img_room_detail.png')}
              key={index}
              style={styles.image}
              resizeMode="cover"
            />
          ) : (
            <Image
              source={{uri: item?.hotel_thumb}}
              key={index}
              style={styles.image}
            />
          )}
          <View style={mainStyles.btnWrap}>
            <View style={mainStyles.starRate}>
              <FastImage
                source={require('../../../../assets/img/icon_star_blue.png')}
                style={mainStyles.iconStarRate}
              />
              <Text style={mainStyles.starRateTxt}>{item.hotel_star}</Text>
            </View>
          </View>

          <View style={styles.hotelInfo}>
            <Text
              style={mainStyles.recentName}
              numberOfLines={1}
              ellipsizeMode="tail">
              {item?.hotel_name}
            </Text>

            <View style={mainStyles.recentCntWrap}>
              <View style={mainStyles.recentCnt}>
                <StarRating
                  type={'main'}
                  rating={Number(item?.hotel_star)}
                  maxRating={Number(5)}
                  color={'#FFFF00'}
                />
                <Text style={mainStyles.recentCntTxt}>{item.hotel_star}</Text>
              </View>
            </View>
            <Text style={mainStyles.recentPrice}>
              {NumbersWithCommas(item.hotel_tot_amt)} {t('common:currency')}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const convertArray = inputArray => {
    let resultArray = [];

    for (let i = 0; i < inputArray.length; i += 4) {
      let fragmentArray = [];

      for (let j = 0; j < 4; j++) {
        if (i + j < inputArray.length) {
          fragmentArray.push(inputArray[i + j]);
        }
      }

      resultArray.push({
        id: `0${i / 4 + 1}`,
        fragments: fragmentArray,
      });
    }

    return resultArray;
  };

  const callApi = async code => {
    setDividen([]);
    setLoading(true);
    try {
      const response = await fetch(
        `https://waflstay.awsome-app.kr:4005/api/hotel/best?gr_code=${code}`,
        {
          headers: {
            lang_cd: selectedLanguageCode === 'en' ? 'en-US' : 'ko-KR',
          },
        },
      );
      const json = await response.json();
      setApiData(json?.data);
      setLoading(false);
      setDividen(convertArray(json?.data?.dataList));
    } catch (err) {
      console.error(err);
      setDividen([]);
      setLoading(false);
    }
  };

  const renderItem = ({item, index}) => {
    return (
      <TouchableOpacity
        onPress={() => {
          scrollToItem(index), setCurrentPage(index);
        }}
        style={[
          {
            backgroundColor: index === currentPage ? '#fff' : 'rgba(0,0,0,.2)',
          },
          styles.dot,
        ]}
      />
    );
  };

  const renderGrid = ({item, index}) => {
    return (
      <View
        style={{
          width: SCREEN_WIDTH,
          marginTop: 10,
        }}>
        <FlatList
          data={item?.fragments}
          numColumns={2}
          scrollEnabled={false}
          renderItem={renderCell}
        />
      </View>
    );
  };

  const scrollToItem = index => {
    flatListRef.current.scrollToIndex({index, animated: true});
  };

  const handleScroll = event => {
    const contentHeight = event.nativeEvent.layoutMeasurement.width;
    const contentOffset = event.nativeEvent.contentOffset.x;
    if (contentOffset % contentHeight !== 0 && Platform.OS === 'ios') {
      return;
    }

    const round = Math.round(contentOffset / contentHeight);
    const visibleIndex = Math.floor(round);
    setCurrentPage(visibleIndex);
  };

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={apiData?.dataGroup}
        renderItem={({item}) => <Item item={item} />}
        keyExtractor={(item, i) => i.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={90}
        decelerationRate="fast"
      />
      {loading ? (
        <BestHotelLoader />
      ) : (
        <>
          <FlatList
            ref={flatListRef}
            data={dividen}
            horizontal
            showsHorizontalScrollIndicator={false}
            pagingEnabled
            renderItem={renderGrid}
            onScroll={handleScroll}
            scrollEventThrottle={16}
          />
          <View style={styles.indicatorView}>
            <FlatList
              data={Array.from({length: dividen?.length}, (_, index) => 1)}
              horizontal
              showsHorizontalScrollIndicator={false}
              renderItem={renderItem}
            />
          </View>
        </>
      )}
    </SafeAreaView>
  );
};

export default BestRatedHotels;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#141319',
  },
  itemContainer: {
    width: 70,
    height: 70,
    borderRadius: 70 / 2,
    margin: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemImage: {
    width: 65,
    height: 65,
    borderRadius: 65 / 2,
  },
  title: {
    fontSize: 12,
  },
  pageContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  },
  image: {
    width: (SCREEN_WIDTH - 40) / 2,
    height: (SCREEN_WIDTH - 100) / 2,
    borderRadius: 10,
  },
  imageContainer: {
    width: (SCREEN_WIDTH / 100) * 50,
    alignItems: 'center',
    marginVertical: 5,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#fff',
    marginLeft: 3,
    marginRight: 3,
    marginTop: 3,
    marginBottom: 3,
  },
  indicatorView: {alignItems: 'center', width: '100%', marginTop: 30},
  hotelInfo: {width: SCREEN_WIDTH / 2 - 20, paddingTop: 10},
});
