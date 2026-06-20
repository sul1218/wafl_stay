import React, {useEffect, useRef} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  Animated,
  Platform,
  StyleSheet,
} from 'react-native';
import {useSelector} from 'react-redux';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MapView, {PROVIDER_GOOGLE, Marker} from 'react-native-maps';
import FastImage from 'react-native-fast-image';
import {useTranslation} from 'react-i18next';
import ModalHeader from './components/modalHeader';
import {useNavigation} from '@react-navigation/native';
import {NumbersWithCommas} from '../../utils/functions';

const HotelMap = props => {
  const navigation = useNavigation();
  const {hotelsList} = useSelector(state => state?.hotelsList);
  const mapRef = useRef(null);
  const scrollRef = useRef(null);

  const {width, height} = Dimensions.get('window');
  const CARD_HEIGHT = 150;
  const CARD_WIDTH = width * 0.85;
  const SPACING_FOR_CARD_INSET = width * 0.1 - 20;
  const delta = 0.0001;
  let mapIndex = 0;
  let mapAnimation = new Animated.Value(0);
  const {t, i18n} = useTranslation();

  useEffect(() => {
    mapAnimation.addListener(({value}) => {
      let index = Math.floor(value / CARD_WIDTH + 0.3); // animate 30% away from landing on the next item
      if (index >= hotelsList.length) {
        index = hotelsList.length - 1;
      }
      if (index <= 0) {
        index = 0;
      }

      clearTimeout(regionTimeout);

      const regionTimeout = setTimeout(() => {
        if (mapIndex !== index) {
          mapIndex = index;
          const {latitude, longitude} = hotelsList[index];
          mapRef.current.animateToRegion(
            {
              latitude: latitude,
              longitude: longitude,
              latitudeDelta: delta,
              longitudeDelta: delta,
            },
            350,
          );
        }
      }, 10);
    });
  });

  const interpolations = hotelsList.map((marker, index) => {
    const inputRange = [
      (index - 1) * CARD_WIDTH,
      index * CARD_WIDTH,
      (index + 1) * CARD_WIDTH,
    ];

    const scale = mapAnimation.interpolate({
      inputRange,
      outputRange: [1, 1.5, 1],
      extrapolate: 'clamp',
    });

    return {scale};
  });

  const onMarkerPress = mapEventData => {
    const markerID = mapEventData._targetInst.return.key;

    let xCor = markerID * CARD_WIDTH + markerID * 20;
    if (Platform.OS === 'ios') {
      xCor = xCor - SPACING_FOR_CARD_INSET;
    }
    scrollRef.current.scrollTo({x: xCor, y: 0, animated: true});
  };
  return (
    <View style={styles.container}>
      <ModalHeader title={props?.title} setModal={props?.setMapVisible} />

      <View
        style={{
          width: '100%',
          height: Platform.OS === 'android' ? height - 40 : height - 100,
        }}>
        <MapView
          ref={mapRef}
          provider={PROVIDER_GOOGLE}
          style={{flex: 1}}
          showsPointsOfInterest={true}
          showsBuildings={true}
          region={{
            latitude: hotelsList[0]?.latitude,
            longitude: hotelsList[0]?.longitude,
            latitudeDelta: delta,
            longitudeDelta: delta,
          }}>
          {hotelsList.map((item, index) => {
            return (
              <Marker
                key={index}
                draggable
                coordinate={{
                  latitude: item.latitude,
                  longitude: item.longitude,
                }}
                onDragEnd={e => alert(JSON.stringify(e.nativeEvent.coordinate))}
                title={item.hotel_name}
                onPress={e => onMarkerPress(e)}
              />
            );
          })}
        </MapView>
        <Animated.ScrollView
          ref={scrollRef}
          horizontal
          scrollEventThrottle={1}
          showsHorizontalScrollIndicator={false}
          style={styles.cardsScroll}
          contentInset={{
            top: 0,
            left: SPACING_FOR_CARD_INSET,
            bottom: 0,
            right: SPACING_FOR_CARD_INSET,
          }}
          contentContainerStyle={{
            paddingHorizontal:
              Platform.OS === 'android' ? SPACING_FOR_CARD_INSET : 0,
          }}
          onScroll={Animated.event(
            [
              {
                nativeEvent: {
                  contentOffset: {
                    x: mapAnimation,
                  },
                },
              },
            ],
            {useNativeDriver: true},
          )}
          pagingEnabled
          snapToAlignment={'center'}
          snapToInterval={CARD_WIDTH + 20}>
          {hotelsList.map((cards, index) => {
            return (
              <TouchableOpacity
                onPress={() => {
                  navigation.navigate('HDetail', {
                    hotel_id: cards?.hotel_id,
                    routeFlag: true,
                  }),
                    props.setMapVisible(false);
                }}
                style={[
                  {
                    width: CARD_WIDTH,
                  },
                  styles.cardsView,
                ]}>
                <View>
                  <FastImage
                    source={{uri: cards?.hotel_thumb}}
                    style={styles.imageSize}
                  />
                </View>
                <View style={styles.hotelDetailView}>
                  <Text style={styles.titleText}>{cards?.hotel_name}</Text>
                  <Text style={styles.addText}>{cards?.hotel_addr}</Text>
                  <View style={styles.direction}>
                    <Text style={styles.amountFont}>
                      {t('common:amount')} :{' '}
                    </Text>

                    <View>
                      <Text>
                        {NumbersWithCommas(cards?.hotel_day_amt)}{' '}
                        {t('common:kRWPrice')}
                      </Text>
                      <Text>{t('common:perRoomNight')}</Text>
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            );
          })}
        </Animated.ScrollView>
      </View>
    </View>
  );
};

export default HotelMap;

const styles = StyleSheet.create({
  container: {backgroundColor: '#fff'},
  cardsScroll: {
    position: 'absolute',
    bottom: 10,
    left: 0,
    right: 0,
  },
  cardsView: {
    backgroundColor: '#fff',
    marginHorizontal: 10,
    flexDirection: 'row',
    padding: 10,
  },
  imageSize: {width: 100, height: 100},
  hotelDetailView: {
    marginLeft: 10,
    marginTop: 5,
    maxWidth: '65%',
  },
  titleText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  addText: {
    fontSize: 16,
    marginTop: 4,
  },
  headerContainer: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#A9A9A9',
    flexDirection: 'row',
    alignItems: 'center',
    borderTopStartRadius: 10,
    borderTopEndRadius: 10,
  },
  closeButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {width: '80%', alignItems: 'center'},
  direction: {flexDirection: 'row'},
  amountFont: {fontWeight: 'bold'},
});
