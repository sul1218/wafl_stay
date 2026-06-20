import React, {useEffect, useState} from 'react';
import {
  View,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Platform,
  FlatList,
  Modal,
  Dimensions,
} from 'react-native';
import {useTranslation} from 'react-i18next';
import FastImage from 'react-native-fast-image';
//styles
import layoutStyles from '../../assets/styles/layout';
import travelStyles from '../../assets/styles/travel';
import reserveStyles from '../../assets/styles/reserve';
//component
import Header from '../../components/Inc/HeaderComponent'; //hearder
import Text from '../../components/Inc/TextComponent'; //font
import StarRating from '../Reserve/HotelDetail/components/HotelStarRating';
import FullImg from '../../components/Inc/fullImgComponent';
import FullImgUrl from '../../components/Inc/fullImgURIComponent';

import {useDispatch, useSelector} from 'react-redux';
import {recommandedTravelCreators} from './redux/recommandedTravel.action';
import {NumbersWithCommas} from '../../utils/functions';
import {useNavigation} from '@react-navigation/native';
import HotelDetailLoader from '../../components/skeltonLoaders/hotelDetailLoader';
import MapView, {Marker, PROVIDER_GOOGLE} from 'react-native-maps';
import HotelMap from '../Reserve/HotelDetail/components/hotelMap';
import Clipboard from '@react-native-community/clipboard';
import Toast from 'react-native-simple-toast';
import {MoreHotelLoader} from '../../components/skeltonLoaders/MoreHotelLoader';
import moment from 'moment';

const RecommendDetail = ({route}) => {
  const {t, i18n} = useTranslation();
  const navigation = useNavigation();
  const selectedLanguageCode = i18n.language;
  const dispatch = useDispatch();
  const height = Dimensions.get('window').height;
  const [mapModal, setMapModal] = useState(false);
  const check_in = moment().add(7, 'd').format('YYYY-MM-DD');
  const check_out = moment().add(8, 'd').format('YYYY-MM-DD');

  const {recommandedHotel, nearbyHotels} = useSelector(
    state => state?.recommandedTravels,
  );

  const hotelDetail = recommandedHotel?.data?.boardData[0];
  const thumbnail = recommandedHotel?.data?.thumbnail[0];

  useEffect(() => {
    dispatch(
      recommandedTravelCreators.detailHotel({
        lang: selectedLanguageCode,
        id: route?.params.idx,
      }),
    );
    dispatch(
      recommandedTravelCreators.nearbyHotels({
        lang: selectedLanguageCode,
        body: {
          point_type: '', //Required, Response from Autocomplete API
          latitude: hotelDetail?.latitude, //Required
          longitude: hotelDetail?.longitude, //Required
          check_in: check_in, //Required
          check_out: check_out, //Required
          occupancy: [
            {
              adult: 2,
            },
          ], //required
          add_conditions: {
            //optional
            country_code: 'KR', //from API -'/comm/country/list'
            city_code: [], //from API -'/comm/city/list/:country_cd'
            //from API -'/hotel/filter'
            hotel_star: [],
            hotel_rate: [],
            hotel_amt: [],
            hotel_themes: [],
            hotel_cate: [],
            hotel_Facilities: [],
          }, //Not required, We will define it later.
        },
        idx: route?.params.idx,
      }),
    );
  }, []);

  const {recommandedDetailLoading, nearbyHotelsLoading} = useSelector(
    state => state?.loadingStates,
  );

  if (Platform.OS === 'android') {
    StatusBar.setBackgroundColor('#000');
    // StatusBar.setTranslucent(false);
    StatusBar.setBarStyle('light-content');
  }

  const copyToClipboard = item => {
    Clipboard.setString(item);
    Toast.show(t('common:copiedAddress'), Toast.BOTTOM, {
      /** 'Copied to Clipboard!' ->  t('common:copiedUrl') */
      backgroundColor: '#eee',
      textColor: '#000',
    });
  };

  function extractImgUrls(data) {
    // Check if the input data is an array
    if (!Array.isArray(data)) {
      return [];
    }

    // Use the map function to extract img_url values
    const imgUrls = data.map(item => item.img_url);

    return imgUrls;
  }

  const renderImages = ({item, index}) => {
    return (
      <TouchableOpacity
        onPress={() =>
          navigation.navigate('Gallery', {
            selectedindex: index,
            headerTitle: t('common:travelGallery'),
            images: extractImgUrls(recommandedHotel?.data?.images),
          })
        }>
        <FullImgUrl
          source={item?.img_url}
          style={travelStyles.detailGalleryItem}
        />
      </TouchableOpacity>
    );
  };
  const renderItem = ({item}) => {
    return (
      <View style={travelStyles.hotelItem}>
        <View style={[reserveStyles.thumb, travelStyles.thumb]}>
          <TouchableOpacity>
            <FullImg
              source={{uri: item?.hotel_thumb}}
              style={[reserveStyles.thumbImg, travelStyles.thumbImg]}
            />
          </TouchableOpacity>
        </View>
        <View style={travelStyles.hotelInfo}>
          <Text style={travelStyles.name}>{item?.hotel_name}</Text>
          <View style={travelStyles.starWrap}>
            <StarRating
              type={'main'}
              rating={Number(item?.hotel_asse)}
              maxRating={Number(5)}
              color={'#f7d503'}
            />
            <Text style={travelStyles.starTxt}>{item?.hotel_asse}</Text>
          </View>
          <Text style={travelStyles.priceHotel}>
            {NumbersWithCommas(item?.hotel_day_amt)} 원
          </Text>
          <TouchableOpacity
            style={[travelStyles.btnDetail]}
            onPress={() =>
              navigation.navigate('HDetail', {
                hotel_id: item?.hotel_id,
              })
            }>
            <Text style={travelStyles.btnDetailTxt}>
              {t('common:btnDetail')}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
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
        <Header title={[t('common:recommendedTravelDetail')]} />
        {recommandedDetailLoading ? (
          <HotelDetailLoader />
        ) : (
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={travelStyles.topImg}>
              <View style={travelStyles.slideInfo}>
                <Text style={travelStyles.slideTit}>{hotelDetail?.title}</Text>
                <View style={travelStyles.tagWrap}>
                  <Text style={travelStyles.tag}>{hotelDetail?.hash_tag}</Text>
                </View>
              </View>

              <FullImgUrl source={thumbnail?.thumbnail_url} />
            </View>
            <Text style={travelStyles.detail}>{hotelDetail?.content}</Text>
            <View style={travelStyles.container}>
              <Text style={travelStyles.secTit}>
                {t('common:travelLocation')}
              </Text>
              <View style={reserveStyles.mapWrap}>
                <TouchableOpacity
                  style={{borderRadius: 12, aspectRatio: 1 / 0.6}}
                  onPress={() => setMapModal(true)}>
                  {hotelDetail?.latitude ? (
                    <MapView
                      provider={PROVIDER_GOOGLE}
                      scrollEnabled={false}
                      style={reserveStyles.mapWrap}
                      region={{
                        latitude: Number(hotelDetail?.latitude),
                        longitude: Number(hotelDetail?.longitude),
                        latitudeDelta: 0.009,
                        longitudeDelta: 0.009,
                      }}>
                      <Marker
                        draggable
                        coordinate={{
                          latitude: Number(hotelDetail?.latitude),
                          longitude: Number(hotelDetail?.longitude),
                        }}
                        onDragEnd={e =>
                          alert(JSON.stringify(e.nativeEvent.coordinate))
                        }
                        title={hotelDetail?.hotel_name}
                      />
                    </MapView>
                  ) : (
                    <FastImage
                      source={require('../../assets/img/img_map.png')}
                      style={reserveStyles.imgMap}
                    />
                  )}
                </TouchableOpacity>
              </View>
              <View style={[{marginTop: 10, flexDirection: 'row'}]}>
                <View style={{width: '5%'}}>
                  <FastImage
                    source={require('../../assets/img/icon_map.png')}
                    style={reserveStyles.iconMap}
                  />
                </View>
                <Text style={[reserveStyles.mapTxt, {width: '80%'}]}>
                  {hotelDetail?.address1}
                </Text>
                <TouchableOpacity
                  style={[reserveStyles.btnDetail]}
                  onPress={() => copyToClipboard(hotelDetail?.address1)}>
                  <Text style={reserveStyles.btnDetailTxt}>
                    {t('common:copyAddress')}
                  </Text>
                </TouchableOpacity>
              </View>
              <Text style={travelStyles.secTit}>
                {t('common:travelGallery')}
              </Text>
              <FlatList
                data={recommandedHotel?.data?.images}
                renderItem={renderImages}
                horizontal
                showsHorizontalScrollIndicator={false}
              />

              <Text style={travelStyles.secTit}>
                {t('common:recommandedNearbyHotels')}
              </Text>
              {nearbyHotels?.data?.dataList ? (
                <FlatList
                  data={nearbyHotelsLoading ? [] : nearbyHotels?.data?.dataList}
                  renderItem={renderItem}
                  ListEmptyComponent={
                    nearbyHotelsLoading ? <MoreHotelLoader /> : null
                  }
                />
              ) : null}
            </View>
          </ScrollView>
        )}
      </View>
      <Modal
        animationType="slide"
        transparent={true}
        visible={mapModal}
        onRequestClose={() => {
          setMapModal(false);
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
              height: Platform.OS === 'ios' ? height - 60 : height,
              borderTopStartRadius: 20,
              borderTopEndRadius: 20,
            }}>
            <HotelMap
              title={t('common:map')}
              setMapModal={setMapModal}
              mapData={hotelDetail}
            />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default RecommendDetail;
