import React, {useEffect} from 'react';
import {View, Text, Pressable} from 'react-native';
import mainStyles from '../../assets/styles/main';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import {mainPageCreators} from './redux/mainPage.action';
import FastImage from 'react-native-fast-image';
import {useNavigation} from '@react-navigation/native';

export default function BestHotelList({item, style}) {
  const {t, i18n} = useTranslation();
  const navigation = useNavigation();
  const selectedLanguageCode = i18n.language;
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(
      mainPageCreators.bestHotels({
        per_page: 10,
        curr_page: 1,
        sort_by: 'best',
        lang: selectedLanguageCode,
      }),
    );
  }, []);

  const onLiked = id => {
    dispatch(
      mainPageCreators.favourBestHotel({
        hotel_id: id,
        lang: selectedLanguageCode,
      }),
    );
  };

  const renderItem = ({item}) => {
    return (
      <View style={[mainStyles.bestHotelItem]}>
        <Pressable
          onPress={() =>
            navigation.navigate('HDetail', {
              hotel_id: item?.hotel_id,
              screen: 'Main',
              routeFlag: false,
            })
          }>
          <FastImage
            source={{uri: item?.hotel_thumb}}
            style={mainStyles.bestHotelThumb2}
          />
          <View style={mainStyles.btnWrap}>
            <View style={mainStyles.starRate}>
              <FastImage
                source={require('../../assets/img/icon_star_blue.png')}
                style={mainStyles.iconStarRate}
              />
              <Text style={mainStyles.starRateTxt}>5</Text>
            </View>
          </View>
          <View style={mainStyles.recentInfo}>
            <Text
              style={mainStyles.recentName}
              numberOfLines={1}
              ellipsizeMode="tail">
              {item?.hotel_name}
            </Text>
            <View style={mainStyles.recentCntWrap}>
              <View style={mainStyles.recentCnt}>
                <FastImage
                  source={require('../../assets/img/icon_star_yellow.png')}
                  style={mainStyles.iconRecentCnt}
                />
                <FastImage
                  source={require('../../assets/img/icon_star_yellow.png')}
                  style={mainStyles.iconRecentCnt}
                />
                <FastImage
                  source={require('../../assets/img/icon_star_yellow.png')}
                  style={mainStyles.iconRecentCnt}
                />
                <FastImage
                  source={require('../../assets/img/icon_star_yellow.png')}
                  style={mainStyles.iconRecentCnt}
                />
                <FastImage
                  source={require('../../assets/img/icon_star_yellow.png')}
                  style={mainStyles.iconRecentCnt}
                />
                <Text style={mainStyles.recentCntTxt}>{item?.hotel_star}</Text>
              </View>
            </View>
            <Text style={mainStyles.recentPrice}>
              {item?.hotel_day_amt} {t('common:currency')}
            </Text>
          </View>
        </Pressable>
        {/* // <Pressable
        //   onPress={() =>
        //     navigation.navigate('HDetail', {
        //       hotel_id: item?.hotel_id,
        //       screen: 'Main',
        //       routeFlag: false,
        //     })
        //   }
        //   style={mainStyles.bestHotelsContainer}>
        //   <FastImage
        //     source={{uri: item?.hotel_thumb}}
        //     style={mainStyles.bestHotelThumb}
        //   />
        //   <TouchableOpacity
        //     onPress={() =>
        //       loginUser?.accessToken
        //         ? onLiked(item?.hotel_id)
        //         : setModalVisible(true)
        //     }
        //     style={[buttonStyles.btnLike, mainStyles.btnBestHotelLikes]}>
        //     {item?.this_favor ? (
        //       <AntDesign name="heart" size={30} color="#2c40ff" />
        //     ) : (
        //       <AntDesign name="heart-o" size={30} color="#fff" />
        //     )}
        //   </TouchableOpacity>
        //   <View style={mainStyles.bestHotelInfo}>
        //     <Text
        //       style={mainStyles.bestHotelName}
        //       numberOfLines={1}
        //       ellipsizeMode="tail">
        //       {item?.hotel_name}
        //     </Text>
        //     <Text style={mainStyles.bestHotelPrice}>
        //       {item?.hotel_day_amt} {t('common:currency')}
        //     </Text>
        //     <View style={mainStyles.bestHotelCntWrap}>
        //       <Text style={mainStyles.bestHotelCntTxt}>
        //         {item?.hotel_addr.substring(
        //           item?.hotel_addr.lastIndexOf(',') + 2,
        //         )}
        //       </Text>
        //       <View style={[mainStyles.recentCnt, mainStyles.bestHotelCnt]}>
        //         <FastImage
        //           source={require('../../assets/img/icon_star.png')}
        //           style={mainStyles.iconRecentCnt}
        //         />
        //         <Text style={mainStyles.recentCntTxt}>{item?.hotel_star}</Text>
        //       </View>
        //       <View style={[mainStyles.recentCnt, mainStyles.bestHotelCnt]}>
        //         <FastImage
        //           source={require('../../assets/img/icon_thumb_white.png')}
        //           style={mainStyles.iconRecentCnt}
        //         />
        //         <Text style={mainStyles.recentCntTxt}>{item?.hotel_asse}</Text>
        //       </View>
        //     </View>
        //   </View>
        // </Pressable> */}
      </View>
    );
  };
  return (
    <View style={mainStyles.bestHotelList}>
      {/* <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={bestHotels}
        renderItem={renderItem}
      /> */}
      <View style={[mainStyles.bestHotelItem]}>
        <Pressable
          onPress={() =>
            navigation.navigate('HDetail', {
              hotel_id: item?.hotel_id,
              screen: 'Main',
              routeFlag: false,
            })
          }>
          <FastImage
            source={{uri: item?.hotel_thumb}}
            style={mainStyles.bestHotelThumb2}
          />
          <View style={mainStyles.btnWrap}>
            <View style={mainStyles.starRate}>
              <FastImage
                source={require('../../assets/img/icon_star_blue.png')}
                style={mainStyles.iconStarRate}
              />
              <Text style={mainStyles.starRateTxt}>5</Text>
            </View>
          </View>
          <View style={mainStyles.recentInfo}>
            <Text
              style={mainStyles.recentName}
              numberOfLines={1}
              ellipsizeMode="tail">
              {item?.hotel_name}
            </Text>
            <View style={mainStyles.recentCntWrap}>
              <View style={mainStyles.recentCnt}>
                <FastImage
                  source={require('../../assets/img/icon_star_yellow.png')}
                  style={mainStyles.iconRecentCnt}
                />
                <FastImage
                  source={require('../../assets/img/icon_star_yellow.png')}
                  style={mainStyles.iconRecentCnt}
                />
                <FastImage
                  source={require('../../assets/img/icon_star_yellow.png')}
                  style={mainStyles.iconRecentCnt}
                />
                <FastImage
                  source={require('../../assets/img/icon_star_yellow.png')}
                  style={mainStyles.iconRecentCnt}
                />
                <FastImage
                  source={require('../../assets/img/icon_star_yellow.png')}
                  style={mainStyles.iconRecentCnt}
                />
                <Text style={mainStyles.recentCntTxt}>{item?.hotel_star}</Text>
              </View>
            </View>
            <Text style={mainStyles.recentPrice}>
              {item?.hotel_day_amt} {t('common:currency')}
            </Text>
          </View>
        </Pressable>
      </View>
    </View>
  );
}
