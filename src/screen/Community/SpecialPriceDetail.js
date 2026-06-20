import React, {useEffect, useState} from 'react';
import {
  View,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Platform,
  FlatList,
} from 'react-native';
import {useTranslation} from 'react-i18next';
import layoutStyles from '../../assets/styles/layout';
import commonStyles from '../../assets/styles/common';
import buttonStyles from '../../assets/styles/button';
import communityStyles from '../../assets/styles/community';
import Text from '../../components/Inc/TextComponent';
import Header from '../../components/Inc/HeaderComponent';
import ButtonComponent from '../../components/Inc/ButtonComponent'; //button component
import FullImg from '../../components/Inc/fullImgComponent'; //thumnail
import FastImage from 'react-native-fast-image';
import {useDispatch, useSelector} from 'react-redux';
import {communityCreators} from './redux/community.action';
import HotelListLoader from '../../components/skeltonLoaders/hotelListLoader';

const SpecialPriceDetail = ({navigation, route}) => {
  const {t, i18n} = useTranslation();

  const {specialDetail} = useSelector(state => state?.community);
  const {noticeListLoading} = useSelector(state => state?.loadingStates);
  const dispatch = useDispatch();
  console.log('xxx--->>>specialDetail,', noticeListLoading);

  if (Platform.OS === 'android') {
    StatusBar.setBackgroundColor('#000');
    // StatusBar.setTranslucent(false);
    StatusBar.setBarStyle('light-content');
  }

  useEffect(() => {
    dispatch(communityCreators.specialDetail({idx: route.params}));
  }, []);

  return (
    <SafeAreaView style={[layoutStyles.container, layoutStyles.containerBlack]}>
      <StatusBar
        translucent={false}
        backgroundColor={'#000'}
        barStyle={'light-content'}
      />
      <View style={layoutStyles.container}>
        <Header title={t('common:special')} />
        {!noticeListLoading ? (
          <ScrollView>
            <View>
              <View style={communityStyles.topWrap}>
                <Text style={communityStyles.title}>
                  {specialDetail?.boardData[0]?.title}
                </Text>
                <Text style={communityStyles.date}>
                  {specialDetail?.boardData[0]?.reg_dtm?.slice(0, 10)}
                </Text>
                <Text style={communityStyles.txt}>
                  {specialDetail?.boardData[0]?.title_sub}
                </Text>
                <Text style={communityStyles.price}>
                  {specialDetail?.boardData[0]?.etc1}원
                </Text>
              </View>
              <FlatList
                data={specialDetail?.thumbnailList}
                renderItem={({item}) => (
                  <View style={communityStyles.imgWrap}>
                    <FastImage
                      source={{uri: item?.img_url}}
                      style={[commonStyles.imgResize, {aspectRatio: 1.75}]}
                    />
                  </View>
                )}
                keyExtractor={item => item.key_idx}
              />
            </View>
          </ScrollView>
        ) : (
          <HotelListLoader />
        )}
        <ButtonComponent
          title={t('common:makePayment')}
          onPress={() => navigation.navigate('Pay')}
          style={[buttonStyles.bgBlue, buttonStyles.btnBdrNone]}
          textType={[buttonStyles.fontWhite]}
        />
      </View>
    </SafeAreaView>
  );
};
export default SpecialPriceDetail;
