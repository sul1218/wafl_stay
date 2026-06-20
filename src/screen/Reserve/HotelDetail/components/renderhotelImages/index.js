import React from 'react';
import {View, Text, Dimensions, TouchableOpacity} from 'react-native';
import reserveStyles from '../../../../../assets/styles/reserve';
import {useNavigation} from '@react-navigation/native';
import FastImage from 'react-native-fast-image';
import {useSelector} from 'react-redux';

const RenderHotelImages = ({
  item,
  index,
  imageLength,
  title,
  galleryImages,
  imageStyles,
  setRoomInfoVisible,
  screen,
}) => {
  const navigation = useNavigation();
  const screenWidth = Dimensions.get('window').width;
  const imageUrl = {uri: item};

  return (
    <TouchableOpacity
      onPress={() => {
        navigation.navigate(
          screen === 'Reserve' ? 'GalleryReserve' : 'Gallery',
          {
            selectedindex: index,
            headerTitle: title,
            images: galleryImages,
          },
        ),
          setRoomInfoVisible ? setRoomInfoVisible(false) : null;
      }}>
      <FastImage
        source={imageUrl}
        style={[
          reserveStyles.hotelVisualImage,
          {
            width: screenWidth - 36,
            marginHorizontal: 18,
            ...imageStyles,
          },
        ]}
        resizeMode="stretch"
      />
      <View style={[reserveStyles.iconGallery]}>
        <Text style={[reserveStyles.iconGalleryTxt]}>{imageLength}</Text>
        <FastImage
          source={require('../../../../../assets/img/icon_gallery.png')}
          style={[reserveStyles.iconGalleryImage]}
          resizeMode="contain"
        />
      </View>
    </TouchableOpacity>
  );
};

export default RenderHotelImages;
