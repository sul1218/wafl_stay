import React from 'react';
import {View} from 'react-native';
import MapView, {PROVIDER_GOOGLE, Marker} from 'react-native-maps';
import {useSelector} from 'react-redux';
import layoutStyles from '../../../../../assets/styles/layout';
import reserveStyles from '../../../../../assets/styles/reserve';
import ModalHeader from '../../../../Search/components/modalHeader';

const HotelMap = props => {
  const {hotelDetail} = useSelector(state => state?.hotelDetail);
  const data = props?.mapData;
  return (
    <View style={layoutStyles.container}>
      <ModalHeader title={props?.title} setModal={props?.setMapModal} />
      <MapView
        provider={PROVIDER_GOOGLE}
        style={reserveStyles.flex1}
        region={{
          latitude: Number(data ? data?.latitude : hotelDetail?.hotel_latitude),
          longitude: Number(
            data ? data?.longitude : hotelDetail?.hotel_longitude,
          ),
          latitudeDelta: 0.009,
          longitudeDelta: 0.009,
        }}>
        <Marker
          draggable
          coordinate={{
            latitude: Number(
              data ? data?.latitude : hotelDetail?.hotel_latitude,
            ),
            longitude: Number(
              data ? data?.longitude : hotelDetail?.hotel_longitude,
            ),
          }}
          onDragEnd={e => alert(JSON.stringify(e.nativeEvent.coordinate))}
          title={hotelDetail?.hotel_name}
        />
      </MapView>
    </View>
  );
};

export default HotelMap;
