/* eslint-disable react-hooks/exhaustive-deps */
import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import layoutStyles from '../../../assets/styles/layout';
import buttonStyles from '../../../assets/styles/button';
import reserveStyles from '../../../assets/styles/reserve';
import ButtonComponent from '../../../components/Inc/ButtonComponent'; //Button component
import Header from '../../../components/Inc/HeaderComponent'; //hearder
import Text from '../../../components/Inc/TextComponent'; //font
import ButtonTop from '../../../components/Inc/ButtonTop';
import FeedList from '../../Feed/_feedList';
import IntroCompoent from '../_Intro';
import InfoCompoent from '../_FacilitiesInfo';
import PolicyCompoent from '../_Policy';
import FaqCompoent from '../_Faq';
import Tab from '../../../components/Inc/subTabs';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import {hotelDetailCreators} from './redux/hotelDetail.action';
import RenderHotelImages from './components/renderhotelImages';
import RenderGalleryFilters from './components/renderGalleryFilters';
import HotelDetailLoader from '../../../components/skeltonLoaders/hotelDetailLoader';
import RenderHotelRooms from './components/renderHotelRooms';
import FastImage from 'react-native-fast-image';

const HotelListPage = ({navigation, route}) => {
  // Variables
  const roomsPayload = route?.params;
  const dispatch = useDispatch();
  const {t, i18n} = useTranslation();
  const selectedLanguageCode = i18n.language;
  const {hotelDetail, hotelFeeds, hotelRooms} = useSelector(
    state => state?.hotelDetail,
  );
  const tabs = [
    {
      id: 1,
      title: t('common:intro'),
    },
    {
      id: 2,
      title: t('common:facilities'),
    },
    {
      id: 3,
      title: t('common:policy'),
    },
    {
      id: 4,
      title: t('common:faq'),
    },
  ];

  const {hotelSearchParams} = useSelector(state => state?.hotelsList);
  const {hotelDetailLoading} = useSelector(state => state?.loadingStates);
  // Hooks
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('');
  const [galleryImages, setGalleryImages] = useState([]);
  const [selectedTab, setSelectedTab] = useState(t('common:intro'));

  const Capitalized = string => {
    return string.charAt(0).toUpperCase() + string.slice(1);
  };

  const renderFilter = ({item, index}) => {
    return (
      <RenderGalleryFilters
        item={item}
        selected={selectedFilter}
        setSelected={setSelectedFilter}
        setGalleryImages={setGalleryImages}
      />
    );
  };

  const renderImages = ({item, index}) => {
    return (
      <RenderHotelImages
        item={item}
        index={index}
        title={selectedFilter}
        galleryImages={galleryImages}
      />
    );
  };
  const {latitude, longitude, point_type, ...roomsConditions} =
    hotelSearchParams;
  useEffect(() => {
    dispatch(
      hotelDetailCreators.hotelDetail({
        id: roomsPayload?.hotel_id,
        lang: selectedLanguageCode,
      }),
    );
    dispatch(
      hotelDetailCreators.hotelFeeds({
        id: roomsPayload?.hotel_id,
        lang: selectedLanguageCode,
      }),
    );
    dispatch(
      hotelDetailCreators.hotelRooms({
        hotel_Id: roomsPayload?.hotel_id,
        lang: selectedLanguageCode,
        api_body: roomsPayload?.routeFlag ? roomsConditions : {},
      }),
    );
  }, []);
  useEffect(() => {
    hotelDetail?.hotel_images
      ? (setGalleryImages(hotelDetail?.hotel_images[0]?.images),
        setSelectedFilter(hotelDetail?.hotel_images[0]?.group))
      : null;
  }, [hotelDetail]);

  const fnOpenModal = () => {
    setModalVisible(true);
  };
  const scrollRef = useRef(); // Create scrollRef constant
  const scrollTop = () => {
    scrollRef.current.scrollTo({
      x: 0, // Required
      y: 0, // Required
      animated: true,
    });
  };
  return (
    <SafeAreaView style={layoutStyles.container}>
      <Header title={t('common:hotelDetails')} />
      {hotelDetailLoading ? (
        <HotelDetailLoader />
      ) : (
        <ScrollView ref={scrollRef} showsVerticalScrollIndicator={false}>
          <View style={layoutStyles.pageBottom}>
            {/* detail top */}
            <View style={[layoutStyles.centerPadding, reserveStyles.detailTop]}>
              <View style={reserveStyles.detailTopInfo}>
                <View style={reserveStyles.grade}>
                  <FastImage
                    source={require('../../../assets/img/icon_star.png')}
                    style={reserveStyles.gradeIcon}
                  />
                  <Text style={reserveStyles.gradeNum}>
                    {hotelDetail?.hotel_star}
                  </Text>
                </View>
                <Text style={reserveStyles.topTit}>
                  {hotelDetail?.hotel_name}
                </Text>
                <TouchableOpacity>
                  <FastImage
                    source={require('../../../assets/img/icon_share.png')}
                    style={reserveStyles.iconBtnShare}
                  />
                </TouchableOpacity>
                <TouchableOpacity>
                  <FastImage
                    source={require('../../../assets/img/icon_like_blue.png')}
                    style={reserveStyles.iconBtnLike}
                  />
                </TouchableOpacity>
              </View>
              <Text style={reserveStyles.address}>
                {hotelDetail?.hotel_addr}
              </Text>
              <View style={reserveStyles.detailTopInfo}>
                <Text style={[reserveStyles.topRateTxt, reserveStyles.blue]}>
                  {hotelDetail?.hotel_asse}
                </Text>
                <Text style={[reserveStyles.topRateTxt]}>/ 5.0 – </Text>
                <Text style={[reserveStyles.topRateTxtBold]}>
                  {hotelDetail?.hotel_asse_text}
                </Text>
                <TouchableOpacity
                  onPress={() => navigation.navigate('HotelReview')}>
                  <Text
                    style={[
                      reserveStyles.topRateTxt,
                      reserveStyles.blue,
                    ]}>{` (Total ${hotelDetail?.hotel_review_cnt} Reviews)`}</Text>
                </TouchableOpacity>
              </View>
              <View style={reserveStyles.topTagWrap}>
                {hotelDetail?.hotel_tag?.map(item => {
                  return (
                    <View style={reserveStyles.tagItem}>
                      <Text>#{Capitalized(item)}</Text>
                    </View>
                  );
                })}
              </View>
            </View>
            {/* Facility */}
            <View
              style={[layoutStyles.centerPadding, reserveStyles.FacilityWrap]}>
              <Text style={reserveStyles.contTit}>
                {t('common:facilityGallery')}
              </Text>
              <View style={reserveStyles.btnFacilityWrap}>
                <FlatList
                  horizontal
                  data={hotelDetail?.hotel_images}
                  renderItem={renderFilter}
                  showsHorizontalScrollIndicator={false}
                />
              </View>
              <View>
                <FlatList
                  horizontal
                  data={galleryImages}
                  renderItem={renderImages}
                  showsHorizontalScrollIndicator={false}
                />
              </View>
              <View style={reserveStyles.topTagWrap}>
                <Text>{t('common:checkMovieAboutHotel')}</Text>
                <TouchableOpacity
                  onPress={() => navigation.navigate('Movie')}
                  style={[reserveStyles.btnMap, buttonStyles.lineBlue]}>
                  <Text style={reserveStyles.btnMapTxt}>
                    {t('common:seeMovie')}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
            {/* feed */}
            <View style={[layoutStyles.centerPadding, reserveStyles.feedWrap]}>
              <View style={reserveStyles.titBox}>
                <Text style={[reserveStyles.feedTit, reserveStyles.blue]}>
                  {hotelDetail?.hotel_name}
                </Text>
                <Text style={reserveStyles.feedTit}>
                  {t('common:checkMembersFeed')}
                </Text>
              </View>

              <FlatList
                data={hotelFeeds}
                horizontal
                renderItem={({item}) => (
                  <FeedList
                    height={200}
                    line={2}
                    item={item}
                    feedType={reserveStyles.hotelFeeds}
                    route={'Main'}
                  />
                )}
                showsHorizontalScrollIndicator={false}
              />
            </View>
            {/* Room list */}
            <View
              style={[layoutStyles.centerPadding, layoutStyles.detailWrapTop]}>
              <Text style={reserveStyles.contTit}>
                {t('common:roomSelect')}
              </Text>

              {hotelRooms?.length > 0 &&
                hotelRooms?.map((room, index) => {
                  return (
                    <RenderHotelRooms
                      item={room}
                      index={index}
                      roomsPayload={roomsPayload}
                    />
                  );
                })}
            </View>
            {/* tab */}
            <Tab
              selectedTab={selectedTab}
              setSelectedTab={setSelectedTab}
              tab={tabs}
            />
            <View style={[reserveStyles.contWrap]}>
              {selectedTab === t('common:intro') ? (
                <IntroCompoent info={hotelDetail} />
              ) : selectedTab === t('common:facilities') ? (
                <InfoCompoent />
              ) : selectedTab === t('common:policy') ? (
                <PolicyCompoent />
              ) : (
                <FaqCompoent />
              )}
            </View>
          </View>
          <ButtonComponent
            style={[buttonStyles.bgBlue, buttonStyles.btnBdrNone]}
            afterIcon={require('../../../assets/img/icon_arrow_right_white.png')}
            afterIconType={buttonStyles.iconArrow}
            onPress={() => navigation.navigate('Room')}>
            <Text style={[buttonStyles.fontWhite]}>
              {t('common:editScheduleRoom')}
            </Text>
          </ButtonComponent>
        </ScrollView>
      )}
      <ButtonTop onPress={scrollTop} />
    </SafeAreaView>
  );
};

export default HotelListPage;
