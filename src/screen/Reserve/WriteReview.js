import React, {useState} from 'react';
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
import {hotelDetailCreators} from './HotelDetail/redux/hotelDetail.action';
// Write review
const VisitPlanNm = ({navigation, route}) => {
  const hotelInfo = route?.params?.hotelData;
  const resv_seq = route?.params?.resv_seq;
  const {t, i18n} = useTranslation();
  const selectedLanguageCode = i18n.language;
  const {reviewLoading} = useSelector(state => state?.loadingStates);
  const {userDetails} = useSelector(state => state.user);

  const [reviewContent, setReviewContent] = useState('');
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
    // StatusBar.setTranslucent(false);
    StatusBar.setBarStyle('light-content');
  }

  const writeReview = () => {
    dispatch(
      hotelDetailCreators.postReview({
        lang: selectedLanguageCode,
        api_body: {
          resv_seq: resv_seq,
          hotel_idx: hotelInfo?.hotel_id,
          user_seq: userDetails?.user_seq,
          review: reviewContent,
          etc1: (reviews[0]?.value).toFixed(1),
          etc2: (reviews[1]?.value).toFixed(1),
          etc3: (reviews[2]?.value).toFixed(1),
          etc4: (reviews[3]?.value).toFixed(1),
          etc5: (reviews[4]?.value).toFixed(1),
        },
      }),
    );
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

        <View style={layoutStyles.pageBottom}>
          <View style={layoutStyles.centerPadding}>
            <FlatList
              ListHeaderComponent={
                <View
                  style={[layoutStyles.centerV, layoutStyles.detailWrapTop]}>
                  <Text style={reserveDtStyles.hotelName}>
                    {hotelInfo?.hotel_name}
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
                      reviewLoading ? (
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
                        : writeReview()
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
      </View>
    </SafeAreaView>
  );
};
export default VisitPlanNm;
