import React, {useEffect} from 'react';
import {
  View,
  SafeAreaView,
  ScrollView,
  Alert,
  StatusBar,
  Platform,
  FlatList,
} from 'react-native';
import {useTranslation} from 'react-i18next';

import layoutStyles from '../../assets/styles/layout';
import communityStyles from '../../assets/styles/community';
import buttonStyles from '../../assets/styles/button';
import travelStyles from '../../assets/styles/travel';

import Header from '../../components/Inc/HeaderComponent'; //hearder
import Text from '../../components/Inc/TextComponent'; //font
import commonStyles from '../../assets/styles/common';
import ButtonComponent from '../../components/Inc/ButtonComponent'; //button component
import {useDispatch, useSelector} from 'react-redux';
import FastImage from 'react-native-fast-image';
import {overseasTravelCreators} from './redux/overseasTravel.action';
import {NumbersWithCommas, cutStringAfterT} from '../../utils/functions';
import HotelDetailLoader from '../../components/skeltonLoaders/hotelDetailLoader';

const OverseasDetail = ({navigation, route}) => {
  const {t, i18n} = useTranslation();
  const selectedLanguageCode = i18n.language;
  const {loginUser} = useSelector(state => state.user);
  const {packageDetail} = useSelector(state => state?.overseasTravels);
  const {packageDetailLoading} = useSelector(state => state?.loadingStates);

  const dispatch = useDispatch();
  const idx = route?.params?.idx;

  const Data = packageDetail?.data?.Data[0];
  const thumbnailData = packageDetail?.data?.thumbnail[0];
  const renderImages = ({item}) => {
    return (
      <FastImage
        source={{uri: item?.img_url}}
        style={[travelStyles.detailGalleryItem]}
      />
    );
  };

  if (Platform.OS === 'android') {
    StatusBar.setBackgroundColor('#000');
    // StatusBar.setTranslucent(false);
    StatusBar.setBarStyle('light-content');
  }

  useEffect(() => {
    dispatch(
      overseasTravelCreators.packageDetail({
        lang: selectedLanguageCode,
        idx: idx,
      }),
    );
  }, []);

  return (
    <SafeAreaView style={[layoutStyles.container, layoutStyles.containerBlack]}>
      <StatusBar
        translucent={false}
        backgroundColor={'#000'}
        barStyle={'light-content'}
      />
      <View style={layoutStyles.container}>
        <Header title={t('common:packageTravelProductsDetail')} />
        <>
          {!packageDetailLoading ? (
            <>
              <ScrollView showsVerticalScrollIndicator={false}>
                <View>
                  <View style={communityStyles.packageTopWrap}>
                    <View style={communityStyles.topTitle}>
                      <Text style={[communityStyles.title, layoutStyles.flex1]}>
                        {Data?.title}
                      </Text>
                    </View>
                    <Text style={communityStyles.date}>
                      {Data?.sdate ? cutStringAfterT(Data?.sdate) : ''} ~
                      {Data?.edate ? cutStringAfterT(Data?.edate) : ''}
                    </Text>

                    <View style={communityStyles.topTitle}>
                      <Text style={communityStyles.txt}>
                        여행기간 : {Data?.sales_period}
                      </Text>
                      <Text style={communityStyles.bar}> | </Text>
                      <Text style={communityStyles.txt}>
                        출발일자 :{' '}
                        {Data?.departure_date
                          ? cutStringAfterT(Data?.departure_date)
                          : ''}
                      </Text>
                    </View>
                    <Text style={communityStyles.title}>
                      {NumbersWithCommas(Data?.amount)} {t('common:currency')}
                    </Text>
                  </View>

                  <View
                    style={[
                      layoutStyles.centerPadding,
                      layoutStyles.pageBottom,
                    ]}>
                    <View style={travelStyles.imgGalleryWrap}>
                      <FlatList
                        data={packageDetail?.data?.images}
                        renderItem={renderImages}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                      />
                    </View>
                    <Text style={communityStyles.detailTitle}>상세소개</Text>

                    <Text style={communityStyles.txt}>
                      {Data?.brief_introduction} .
                    </Text>
                    <View style={communityStyles.imgWrap}>
                      <FastImage
                        source={{uri: thumbnailData?.thumbnail_url}}
                        style={[commonStyles.imgResize, {aspectRatio: 1.75}]}
                      />
                    </View>
                    <Text style={communityStyles.txt}>
                      {Data?.detail}
                    </Text>
                  </View>
                </View>
              </ScrollView>
              <ButtonComponent
                title={t('common:makePayment')}
                onPress={() => {
                  loginUser?.accessToken
                    ? navigation.navigate('Pay')
                    : Alert.alert(t('common:pleaseLoginFirst'));
                }}
                style={[buttonStyles.bgBlue, buttonStyles.btnBdrNone]}
                textType={[buttonStyles.fontWhite]}
              />
            </>
          ) : (
            <HotelDetailLoader />
          )}
        </>
      </View>
    </SafeAreaView>
  );
};

export default OverseasDetail;
