import React, {useEffect} from 'react';
import {View, Text, FlatList, StyleSheet, SafeAreaView} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import moment from 'moment';
import {myPageCreators} from '../../redux/myPage.action';
// import RenderHotelList from '../../../Reserve/components/renderHotelList';
import RenderHotelList from './hotelList';
import layoutStyles from '../../../../assets/styles/layout'; //layout style
import HotelListLoader from '../../../../components/skeltonLoaders/hotelListLoader';
import FastImage from 'react-native-fast-image';

const HotelWishList = () => {
  const dispatch = useDispatch();

  const {wishListHotels} = useSelector(state => state?.userPage);
  const {hotelsListLoading} = useSelector(state => state?.loadingStates);
  const {checkInDat, checkOutDat, rooms} = useSelector(
    state => state?.hotelsList,
  );

  const {t, i18n} = useTranslation();
  const selectedLanguageCode = i18n.language;

  const five_days_later = moment().add(5, 'd').format('YYYY-MM-DD');
  const six_days_later = moment().add(6, 'd').format('YYYY-MM-DD');

  useEffect(() => {
    dispatch(
      myPageCreators.hotelWishList({
        api_body: {
          check_in: checkInDat
            ? checkInDat
            : new Date(`${five_days_later}`).toISOString().split('T')[0],
          check_out: checkOutDat
            ? checkOutDat
            : new Date(`${six_days_later}`).toISOString().split('T')[0],
          occupancy: rooms,
        },
        var: {
          per_page: 10,
          curr_page: 1,
        },
        lang: selectedLanguageCode,
      }),
    );
  }, []);

  const emptyComponent = () => {
    return (
      <View style={[layoutStyles.noContWrap]}>
        <FastImage
          source={require('../../../../assets/img/img_noplan.png')}
          style={layoutStyles.noplanImg}
        />
        <Text style={layoutStyles.commentTxt}>
          {t('common:noHotelInWishList')}
        </Text>
      </View>
    );
  };
  return (
    <SafeAreaView>
      {hotelsListLoading ? null : (
        <View style={styles.countView}>
          <Text style={styles.countText}>{t('common:total')}</Text>
          <Text style={[styles.countText, styles.countColor]}>
            {' '}
            {wishListHotels?.data?.totalCnt} {t('common:totalCases')}
          </Text>
        </View>
      )}

      <FlatList
        keyExtractor={(item, index) => index.toString()}
        data={hotelsListLoading ? null : wishListHotels?.data?.dataList}
        contentContainerStyle={{paddingBottom: 200}}
        renderItem={({item}) => (
          <RenderHotelList item={item} route={'MyActivity'} />
        )}
        ListEmptyComponent={
          hotelsListLoading ? <HotelListLoader /> : emptyComponent()
        }
        // contentContainerStyle={{marginBottom: 800}}
        // onEndReachedThreshold={0.1}
        // onEndReached={() => {
        //   hotelsListResponse?.pageCnt === page ? null : onEndReached();
        // }}
        // ListFooterComponent={page > 1 ? <HotelListLoader /> : null}
      />
    </SafeAreaView>
  );
};

export default HotelWishList;

const styles = StyleSheet.create({
  countView: {flexDirection: 'row', marginVertical: 20, marginLeft: 20},
  countText: {fontSize: 14, fontWeight: 'bold'},
  countColor: {color: 'blue'},
});
