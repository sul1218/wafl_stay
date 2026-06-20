import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import Entypo from 'react-native-vector-icons/Entypo';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import {useDispatch} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import searchStyles from '../../../../assets/styles/search';
import {hotelSearchCreators} from '../../../Search/redux/hotelSearch.action';
import FastImage from 'react-native-fast-image';
import style from '../../../../assets/styles/mypage';

const RenderSearchMain = ({
  item,
  setSearchText,
  setShowSearch,
  textStyle,
  containerStyle,
  setFetchHotels,
  fetchHotels,
  setLocationVisible,
  handleSearch,
  onMain,
  searchHistory,
  locationParams,
}) => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  return (
    <View style={[searchStyles.searchRenderMain, containerStyle]}>
      <TouchableOpacity
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingVertical: 2,
          width: '100%',
        }}
        onPress={() => {
          handleSearch ? handleSearch(item) : null;
          onMain
            ? navigation.navigate('HList', {
                currentLatitude: locationParams?.currentLatitude,
                currentLongitude: locationParams?.currentLongitude,
              })
            : null;
          // setSearchText(item?.title);
          setShowSearch(false);
          dispatch(hotelSearchCreators.searchParams(item));
          setFetchHotels ? setFetchHotels(!fetchHotels) : null;
          setLocationVisible ? setLocationVisible(false) : null;
        }}>
        <View style={{width: '10%'}}>
          {searchHistory ? (
            <Ionicons
              name="refresh"
              size={28}
              color="#000"
              style={{transform: [{rotate: '-90deg'}], marginBottom: 10}}
            />
          ) : item?.point_type === 'hotel' ? (
            <FastImage
              source={require('../../../../assets/img/cate_hotel.png')}
              style={{width: 25, height: 25}}
            />
          ) : (
            <Entypo name="location-pin" size={22} color="#000" />
          )}
        </View>
        <View
          style={{
            borderBottomWidth: 1,
            borderColor: '#D3D3D3',
            width: '90%',
            paddingVertical: 8,
            marginBottom: searchHistory ? 5 : 10,
            paddingBottom: searchHistory ? 12 : 8,
          }}>
          <Text
            style={[
              searchStyles.searchRenderTextMain,
              textStyle,
              {fontWeight: searchHistory ? '500' : 'bold'},
            ]}>
            {item?.title}
          </Text>
          {searchHistory ? null : (
            <Text
              style={[
                searchStyles.searchRenderTextMain,
                textStyle,
                {marginTop: 3},
              ]}>
              {item?.desc}
            </Text>
          )}
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default RenderSearchMain;
