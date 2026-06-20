import React, {useEffect} from 'react';
import {View, TouchableOpacity, FlatList} from 'react-native';
import {useTranslation} from 'react-i18next';
//styles
import buttonStyles from '../../assets/styles/button';
import travelStyles from '../../assets/styles/travel';
import reserveStyles from '../../assets/styles/reserve';
//component
import Text from '../../components/Inc/TextComponent'; //font
import ModalHeader from '../Search/components/modalHeader';
import StarRating from '../Reserve/HotelDetail/components/HotelStarRating';
import FullImg from '../../components/Inc/fullImgComponent';
import {useDispatch, useSelector} from 'react-redux';
import {recommandedTravelCreators} from './redux/recommandedTravel.action';
import {NumbersWithCommas} from '../../utils/functions';
import {useNavigation} from '@react-navigation/native';
import {MoreHotelLoader} from '../../components/skeltonLoaders/MoreHotelLoader';
import moment from 'moment';

const NearbyHotels = props => {
  const {t, i18n} = useTranslation();
  const navigation = useNavigation();
  const {nearbyHotels} = useSelector(state => state?.recommandedTravels);
  const {nearbyHotelsLoading} = useSelector(state => state?.loadingStates);
  const selectedLanguageCode = i18n.language;
  const dispatch = useDispatch();
  const check_in = moment().add(7, 'd').format('YYYY-MM-DD');
  const check_out = moment().add(8, 'd').format('YYYY-MM-DD');
  console.log(check_in);
  console.log('xxxx->nearby hotel id', props?.id);
  useEffect(() => {
    dispatch(
      recommandedTravelCreators.nearbyHotels({
        lang: selectedLanguageCode,
        body: {
          point_type: '', //Required, Response from Autocomplete API
          //"point_seq": 8099,   //Required, Response from Autocomplete API
          //"point_title": "Hotel Nafore", //Required, Response from Autocomplete API
          latitude: '37.8362704', //Required
          longitude: '128.8752526', //Required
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
        idx: props?.id,
      }),
    );
  }, []);

  return (
    <View style={{width: '100%', backgroundColor: '#fff', flex: 1}}>
      <ModalHeader title={props?.title} setModal={props?.setModalVisible} />
      <View
        style={{
          marginTop: 10,
          paddingHorizontal: 20,
        }}>
        <FlatList
          data={nearbyHotelsLoading ? [] : nearbyHotels?.data?.dataList}
          ListEmptyComponent={nearbyHotelsLoading ? <MoreHotelLoader /> : null}
          renderItem={({item}) => {
            return (
              <View style={travelStyles.hotelItem}>
                <View style={[reserveStyles.thumb, travelStyles.thumb]}>
                  <TouchableOpacity
                    style={[
                      buttonStyles.btnLike,
                      travelStyles.btnLike,
                    ]}></TouchableOpacity>
                  <View>
                    <FullImg
                      source={{uri: item?.hotel_thumb}}
                      style={[reserveStyles.thumbImg, travelStyles.thumbImg]}
                    />
                  </View>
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
                    onPress={() => {
                      navigation.navigate('HDetail', {
                        hotel_id: item?.hotel_id,
                      }),
                        props?.setModalVisible(false);
                    }}>
                    <Text style={travelStyles.btnDetailTxt}>
                      {t('common:btnDetail')}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            );
          }}
        />
      </View>
    </View>
  );
};

export default NearbyHotels;
