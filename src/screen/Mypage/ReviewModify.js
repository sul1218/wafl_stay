import React, {useEffect, useState} from 'react';
import {
  View,
  SafeAreaView,
  TextInput,
  StatusBar,
  Platform,
  FlatList,
  Alert,
  ActivityIndicator,
} from 'react-native';
import layoutStyles from '../../assets/styles/layout'; //layout style
import buttonStyles from '../../assets/styles/button'; //button style
import formStyles from '../../assets/styles/form'; //form style
import reserveDtStyles from '../../assets/styles/reserveDetail'; //reserve style
import Text from '../../components/Inc/TextComponent'; //text component
import Header from '../../components/Inc/HeaderComponent'; //header component
import ButtonComponent from '../../components/Inc/ButtonComponent'; //button component
import {useTranslation} from 'react-i18next';
import Slider from 'react-native-slider';
import {Var} from '../../assets/styles/var';
import {useDispatch, useSelector} from 'react-redux';
import HotelListLoader from '../../components/skeltonLoaders/hotelListLoader';
import {myPageCreators} from './redux/myPage.action';
// import {hotelDetailCreators} from './HotelDetail/redux/hotelDetail.action';
// Write review
const VisitPlanNm = ({navigation, route}) => {
  const {t, i18n} = useTranslation();
  const selectedLanguageCode = i18n.language;
  const {userDetails} = useSelector(state => state.user);
  const {ReviewInfoLoading, reviewUpdateLoading} = useSelector(
    state => state?.loadingStates,
  );
  const {reviewInfo} = useSelector(state => state?.userPage);
  const [reviewContent, setReviewContent] = useState('');
  const [apiCallCompleted, setApiCallCompleted] = useState(false);
  const dispatch = useDispatch();
  const [reviews, setReviews] = useState([
    {
      title: t('common:clean'),
      sub: `clean`,
      value: 0,
      id: 1,
    },
    {
      title: t('common:employeeAndService'),
      sub: `friendly`,
      value: 0,
      id: 2,
    },
    {
      title: t('common:facilitiesService'),
      sub: `good`,
      value: 0,
      id: 3,
    },
    {
      title: t('common:roomCondition'),
      sub: `good`,
      value: 0,
      id: 4,
    },
    {
      title: t('common:eco'),
      sub: `eco friendly`,
      value: 0,
      id: 5,
    },
  ]);

  if (Platform.OS === 'android') {
    StatusBar.setBackgroundColor('#000');
    StatusBar.setBarStyle('light-content');
  }

  useEffect(() => {
    reviewInfo?.detailData?.length > 0
      ? (setReviews([
          {
            title: t('common:clean'),
            sub: `clean`,
            value: reviewInfo?.detailData[0]?.etc1,
            id: 1,
          },
          {
            title: t('common:employeeAndService'),
            sub: `friendly`,
            value: reviewInfo?.detailData[0]?.etc2,
            id: 2,
          },
          {
            title: t('common:facilitiesService'),
            sub: `good`,
            value: reviewInfo?.detailData[0]?.etc3,
            id: 3,
          },
          {
            title: t('common:roomCondition'),
            sub: `good`,
            value: reviewInfo?.detailData[0]?.etc4,
            id: 4,
          },
          {
            title: t('common:eco'),
            sub: `eco friendly`,
            value: reviewInfo?.detailData[0]?.etc5,
            id: 5,
          },
        ]),
        setReviewContent(reviewInfo?.detailData[0]?.review))
      : null;
  }, [reviewInfo]);

  const UpdateReview = () => {
    dispatch(
      myPageCreators.reviewUpdate({
        listData: {
          lang: selectedLanguageCode,
          user_seq: userDetails?.user_seq,
        },
        updatedData: {
          review_seq: reviewInfo?.detailData[0]?.review_seq,
          review: reviewContent,
          etc1: Math.round(reviews[0].value),
          etc2: Math.round(reviews[1].value),
          etc3: Math.round(reviews[2].value),
          etc4: Math.round(reviews[3].value),
          etc5: Math.round(reviews[4].value),
        },
      }),
    );

    setApiCallCompleted(true);
  };

  const getRatingLabel = value => {
    switch (true) {
      case value >= 0 && value < 1:
        return 'Very Poor';
      case value >= 1 && value < 2:
        return 'Poor';
      case value >= 2 && value < 3:
        return 'Neutral';
      case value >= 3 && value < 4:
        return 'Best';
      case value >= 4 && value <= 5:
        return 'Super Best';
      default:
        return 'Unknown';
    }
  };

  const setReviewCount = (id, value) => {
    const updatedReviews = reviews.map(review =>
      review.id === id ? {...review, value: value} : review,
    );

    setReviews(updatedReviews);
  };

  const addValuesOfObjects = () => {
    let total = 0;

    for (const obj of reviews) {
      if (typeof obj.value === 'number') {
        total += obj.value;
      }
    }

    return (total / 5).toFixed(1);
  };

  useEffect(() => {
    if (!reviewUpdateLoading && apiCallCompleted) {
      navigation.navigate('Review');
    }
  }, [reviewUpdateLoading, apiCallCompleted]);

  const renderReviews = ({item, index}) => {
    return (
      <View style={reserveDtStyles.rateWrap}>
        <View style={reserveDtStyles.rateTxtWrap}>
          <Text style={reserveDtStyles.rateTxt}>{item?.title}</Text>
          <Text style={reserveDtStyles.rateNum}>
            <Text style={reserveDtStyles.rateSelectedTxt}>
              {(item?.value).toFixed(1)}
            </Text>
            /5
          </Text>
        </View>
        <View style={reserveDtStyles.graph}>
          <Slider
            style={{width: '100%', height: 60}}
            trackStyle={{
              height: 60,
              borderRadius: 5,
              backgroundColor: 'transparent',
            }}
            value={item?.value}
            onValueChange={value => setReviewCount(item?.id, value)}
            minimumValue={0}
            step={0.1}
            thumbStyle={{backgroundColor: 'transparent'}}
            maximumValue={5}
            minimumTrackTintColor={Var.blue}
            maximumTrackTintColor={Var.skyblue}
          />
          <Text style={reserveDtStyles.graphTxt}>{item?.sub}</Text>
        </View>
      </View>
    );
  };
  return (
    <SafeAreaView style={[layoutStyles.container, layoutStyles.containerBlack]}>
      <StatusBar
        translucent={false}
        backgroundColor={'#000'}
        barStyle={'light-content'}
      />
      <View style={layoutStyles.container}>
        <Header title={t('common:writeReview')} />
        {ReviewInfoLoading ? (
          <HotelListLoader />
        ) : (
          <View style={layoutStyles.pageBottom}>
            <View style={layoutStyles.centerPadding}>
              <FlatList
                ListHeaderComponent={
                  <View
                    style={[layoutStyles.centerV, layoutStyles.detailWrapTop]}>
                    <Text style={reserveDtStyles.hotelName}>
                      {/* {reviewInfo?.detailData[0]?.hotel_name_en} */}
                    </Text>

                    <View style={reserveDtStyles.topWrap}>
                      <Text style={reserveDtStyles.topRateNum}>
                        {addValuesOfObjects()}
                      </Text>
                      <Text style={reserveDtStyles.topRate}>- 5.0</Text>
                      <Text style={reserveDtStyles.topTxt}>
                        {getRatingLabel(addValuesOfObjects())}
                      </Text>
                    </View>
                  </View>
                }
                data={reviews}
                renderItem={renderReviews}
                showsVerticalScrollIndicator={false}
                ListFooterComponent={
                  <View style={reserveDtStyles.rateWrap}>
                    <View style={reserveDtStyles.rateTxtWrap}>
                      <Text style={reserveDtStyles.rateTxt}>
                        {t('common:reviewMemo')}
                      </Text>
                    </View>
                    <View style={formStyles.comTextAreaLg}>
                      <TextInput
                        editable
                        multiline={true}
                        numberOfLines={4}
                        placeholder={t('common:reviewMemoPlaceholder')}
                        style={formStyles.comTextInputLg}
                        value={reviewContent}
                        onChangeText={text => setReviewContent(text)}
                      />
                    </View>
                    <Text style={formStyles.comTextInputCnt}>0 / 200</Text>
                    <ButtonComponent
                      title={
                        reviewUpdateLoading ? (
                          <ActivityIndicator size={'small'} color={'#fff'} />
                        ) : (
                          t('common:writeComplete')
                        )
                      }
                      onPress={() =>
                        reviewContent === ''
                          ? Alert.alert(
                              ' ',
                              t('common:requireReview'),
                              [
                                {
                                  text: 'ok',
                                  onPress: () => {},
                                  style: 'cancel',
                                },
                              ],
                              {
                                cancelable: false,
                              },
                            )
                          : UpdateReview()
                      }
                      style={[
                        buttonStyles.bgBlue,
                        buttonStyles.btnMt15,
                        buttonStyles.btnBdrNone,
                      ]}
                      textType={[buttonStyles.fontWhite]}
                    />
                    <View style={{height: 40, width: '100%'}} />
                  </View>
                }
              />
            </View>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};
export default VisitPlanNm;
