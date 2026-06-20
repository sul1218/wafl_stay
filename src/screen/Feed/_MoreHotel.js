import React from 'react';
import {View, FlatList, Dimensions} from 'react-native';
import Text from '../../components/Inc/TextComponent';
import {useTranslation} from 'react-i18next';

import modalStyles from '../../assets/styles/modal';
import feedVStyles from '../../assets/styles/feedVideo';
import {useSelector} from 'react-redux';
import HotelItem from '../Reserve/_Item';
import {MoreHotelLoader} from '../../components/skeltonLoaders/MoreHotelLoader';
import EmptyComponent from '../../components/Inc/EmptyComponent';

const MoreHotel = ({modalClose, screen, setIsPlay}) => {
  const {feedNearbyHotels} = useSelector(state => state.feedStates);
  const {feedNearbyLoading} = useSelector(state => state.loadingStates);
  const {t, i18n} = useTranslation();
  const screenWidth = Dimensions.get('window').width;
  return (
    <View style={feedVStyles.shareContainer}>
      <Text style={modalStyles.bottomTitle}>
        {t('common:moreNearbyHotels')}
      </Text>
      <FlatList
        data={feedNearbyLoading ? [] : feedNearbyHotels?.dataList}
        ListEmptyComponent={
          feedNearbyLoading ? (
            <MoreHotelLoader />
          ) : (
            <>
              <View
                style={{
                  width: screenWidth / 1.1,
                }}>
                <EmptyComponent>{t('common:noAvailableHotels')}</EmptyComponent>
              </View>
            </>
          )
        }
        renderItem={({item}) => {
          return (
            <HotelItem
              style={feedVStyles.Hotelitem}
              item={item}
              modalClose={modalClose}
              screen={screen}
              setIsPlay={setIsPlay}
            />
          );
        }}
      />
    </View>
  );
};

export default MoreHotel;
