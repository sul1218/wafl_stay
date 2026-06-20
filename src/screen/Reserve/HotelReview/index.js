import React, {useCallback, useEffect, useState, useRef} from 'react';
import {View, SafeAreaView, StatusBar, FlatList, Platform} from 'react-native';
import layoutStyles from '../../../assets/styles/layout';
import buttonStyles from '../../../assets/styles/button';
import reserveStyles from '../../../assets/styles/reserve';
import reserveDtStyles from '../../../assets/styles/reserveDetail';
import Header from '../../../components/Inc/HeaderComponent';
import Dropdown from '../../../components/Inc/Dropdown'; //select box
import Text from '../../../components/Inc/TextComponent';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import {hotelDetailCreators} from '../HotelDetail/redux/hotelDetail.action';
import RatingLoader from '../../../components/skeltonLoaders/ratingLoader';
import moment from 'moment';
import ReviewsLoader from '../../../components/skeltonLoaders/reviewLoader';

const HotelReview = ({navigation, route}) => {
  const {hotelId, hotelName, hotelReviewsCount} = route?.params;
  const dispatch = useDispatch();
  const {t, i18n} = useTranslation();
  const [selected, setSelected] = useState({});
  const [page, setPage] = useState(1);
  const data = [{label: '--', value: '0'}];
  const selectedLanguageCode = i18n.language;
  const {hotelRating, hotelReviews} = useSelector(state => state?.hotelDetail);
  const {hotelRatingLoader, hotelReviewLoader} = useSelector(
    state => state?.loadingStates,
  );
  useEffect(() => {
    console.log('hotelId :', hotelId);
    dispatch(
      hotelDetailCreators.hotelRating({
        id: hotelId,
        lang: selectedLanguageCode,
      }),
    );
    dispatch(
      hotelDetailCreators.hotelReviews({
        per_page: 20,
        cur_page: 1,
        id: hotelId,
        lang: selectedLanguageCode,
      }),
    );
  }, []);
  const Capitalized = string => {
    return string.charAt(0).toUpperCase() + string.slice(1);
  };
  const MainHeaderComponent = () => (
    <FlatList
      data={hotelRatingLoader ? [] : hotelRating?.details}
      renderItem={renderItem}
      ListHeaderComponent={renderHeader()}
      ListEmptyComponent={<RatingLoader />}
    />
  );
  const renderItem = ({item}) => {
    return (
      <View style={[reserveStyles.detailTopInfo, reserveStyles.rateWrap]}>
        <Text style={reserveStyles.rateTxt}>{Capitalized(item?.value)}</Text>
        <View style={[reserveDtStyles.graph, reserveStyles.graph]}>
          <View
            style={[
              reserveDtStyles.graphSelected,
              reserveStyles.graphSelected,
              {width: `${item?.rate * 20}%`},
            ]}
          />
        </View>
        <Text style={reserveStyles.rateNum}>{item?.rate}</Text>
      </View>
    );
  };

  const renderHeader = () => {
    return (
      <>
        {hotelRatingLoader ? (
          <RatingLoader />
        ) : (
          <>
            <Text style={reserveStyles.title}>{hotelName}</Text>
            <View style={[reserveStyles.topWrap]}>
              <Text style={reserveDtStyles.topRateNum}>
                {hotelRating?.rating?.rate}
              </Text>
              <Text style={reserveDtStyles.topRate}>- 5.0</Text>
              <Text style={reserveDtStyles.topTxt}>
                {hotelRating?.rating?.value}
              </Text>
            </View>
            <Text
              style={[
                reserveStyles.checkTxt,
                reserveStyles.checkTxtBold,
                {alignSelf: 'center', marginBottom: 10},
              ]}>
              {hotelReviewsCount} {t('common:Review')}
            </Text>
          </>
        )}
      </>
    );
  };

  const MainFooterComponent = () => (
    <>
      <View style={[reserveStyles.listWrap]}>
        <View style={[reserveStyles.reviewList]}>
          <FlatList
            ref={flatListRef}
            data={
              hotelReviewLoader && page === 1
                ? []
                : hotelReviews?.data?.dataList
            }
            contentContainerStyle={{borderWidth: 2}}
            keyExtractor={(item, index) => index.toString()} //Add this line
            ListHeaderComponent={hotelReviewsRenderHeader}
            renderItem={hotelReviewsRenderItem}
            ListEmptyComponent={hotelReviewLoader ? <ReviewsLoader /> : null}
            onEndReachedThreshold={0.5}
            onEndReached={() =>
              hotelReviews?.data?.pageCnt === page ? null : onEndReached()
            }
            ListFooterComponent={
              page > 1 && hotelReviewLoader ? <ReviewsLoader /> : null
            }
          />
        </View>
      </View>
    </>
  );

  const hotelReviewsRenderItem = ({item}) => {
    return (
      <View style={[reserveStyles.reviewItem]}>
        <View style={[reserveStyles.detailTopInfo]}>
          <Text style={reserveStyles.contTit}>{item?.rating}</Text>
          <Text style={[reserveStyles.contTit, reserveStyles.pdl10]}>
            {item?.value}
          </Text>
          <View style={reserveStyles.reviewInfo}>
            <Text style={reserveStyles.reviewWriter}>
              {item?.reviewer_name}
            </Text>
            <Text style={reserveStyles.reviewDate}>
              {moment(item?.date_submitted).format('L')}
            </Text>
          </View>
        </View>

        <Text style={[reserveStyles.titleTxt]}>{item?.title}</Text>
        <Text style={[reserveStyles.contTxt]}>{item?.text}</Text>
      </View>
    );
  };

  const hotelReviewsRenderHeader = () => (
    <>
      <View style={[reserveStyles.detailTopInfo]}>
        <Text style={reserveStyles.reviewTit}>
          {t('common:review')}{' '}
          <Text style={[reserveStyles.reviewTit, reserveStyles.blue]}>
            {hotelReviews?.data?.totalCnt}(case)
          </Text>
        </Text>
        {/* <View style={[buttonStyles.dropdownWrap, reserveStyles.reviewDrop]}>
          <Dropdown
            label={t('common:recent')}
            data={data}
            onSelect={setSelected}
          />
        </View> */}
      </View>
    </>
  );

  const flatListRef = useRef(null);

  const onEndReached = () => {
    dispatch(
      hotelDetailCreators.hotelReviews({
        per_page: 20,
        cur_page: page + 1,
        id: hotelId,
        lang: selectedLanguageCode,
        concat: true,
      }),
    );
    setPage(page + 1);
  };

  if(Platform.OS === 'android'){
    StatusBar.setBackgroundColor("#000");
    // StatusBar.setTranslucent(false);
    StatusBar.setBarStyle("light-content");
  }

  return (
    <SafeAreaView style={[layoutStyles.container, layoutStyles.containerBlack]}>
      <StatusBar translucent={false} backgroundColor={"#000"} barStyle={"light-content"}/>
      <View style={layoutStyles.container}>
        <Header title={t('common:hotelReview')} /> 
        <View style={[reserveStyles.contWrap]}>
          <FlatList
            data={[]}
            renderItem={null}
            contentContainerStyle={{paddingBottom: 60}}
            showsVerticalScrollIndicator={false}
            ListHeaderComponent={MainHeaderComponent}
            ListFooterComponent={MainFooterComponent}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default HotelReview;
