import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  SafeAreaView,
  Pressable,
  TouchableOpacity,
  FlatList,
  Dimensions,
} from 'react-native';
import buttonStyles from '../../assets/styles/button';
import layoutStyles from '../../assets/styles/layout';
import reserveStyles from '../../assets/styles/reserve';
import Header from '../../components/Inc/HeaderComponent'; //hearder
import FullImg from '../../components/Inc/fullImgComponent'; //thumnail
import {useTranslation} from 'react-i18next';
import FastImage from 'react-native-fast-image';
const GalleryPage = ({navigation, route}) => {
  const flatListRef = useRef(null);
  const roomGallery = route?.params?.images;

  const title = route?.params?.headerTitle;
  const {t} = useTranslation();
  const [selectedImage, setSelectedImage] = useState(0);

  const scrollToImage = index => {
    flatListRef.current.scrollToIndex({index, animated: true});
  };

  useEffect(() => {
    route?.params?.selectedindex
      ? setSelectedImage(route?.params?.selectedindex)
      : null;
  }, []);

  const renderRooms = ({item, index}) => {
    return (
      <TouchableOpacity
        disabled={selectedImage === index ? true : false}
        style={reserveStyles.galleryBox}
        onPress={() => {
          setSelectedImage(index);
        }}>
        <FastImage
          source={{uri: item}}
          style={[
            reserveStyles.imgGalleryThumb,
            {
              opacity: selectedImage === index ? 0.3 : null,
            },
          ]}
        />
        <View
          style={[
            reserveStyles.imageOverLay,
            {
              opacity: selectedImage === index ? 0.4 : 0,
            },
          ]}
        />
      </TouchableOpacity>
    );
  };
  const screenHeight = Dimensions.get('screen').height;
  const screenWidth = Dimensions.get('screen').width;
  return (
    <SafeAreaView
      style={{
        height: screenHeight,
        width: screenWidth,
        backgroundColor: '#000',
      }}>
      <Header title={title ? title : t('common:roomGallery')} />
      <View style={layoutStyles.paddingWrap}>
        <View style={reserveStyles.imgGalleryWrap}>
          <FullImg
            style={reserveStyles.imgGallery}
            source={{uri: roomGallery[selectedImage]}}
          />

          <View style={buttonStyles.btnSlide}>
            <Pressable
              disabled={selectedImage === 0 ? true : false}
              onPress={() => {
                setSelectedImage(selectedImage - 1),
                  scrollToImage(selectedImage - 1);
              }}
              style={buttonStyles.btnSlidePrev}>
              {selectedImage === 0 ? null : (
                <FastImage
                  source={require('../../assets/img/icon_slide_prev.png')}
                  style={[buttonStyles.iconSlide]}
                />
              )}
            </Pressable>
            <Pressable
              disabled={roomGallery.length - 1 === selectedImage ? true : false}
              style={buttonStyles.btnSlideNext}
              onPress={() => {
                setSelectedImage(selectedImage + 1),
                  scrollToImage(selectedImage + 1);
              }}>
              {roomGallery.length - 1 === selectedImage ? null : (
                <FastImage
                  source={require('../../assets/img/icon_slide_next.png')}
                  style={buttonStyles.iconSlide}
                />
              )}
            </Pressable>
          </View>
        </View>
        <View style={reserveStyles.galleryThumbWrap}>
          <FlatList
            ref={flatListRef}
            data={roomGallery}
            renderItem={renderRooms}
            horizontal
            showsHorizontalScrollIndicator={false}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default GalleryPage;
