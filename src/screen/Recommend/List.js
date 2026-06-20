import React, {useEffect, useState} from 'react';
import {
  View,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Platform,
  Modal,
  Dimensions,
  FlatList,
} from 'react-native';
import {useTranslation} from 'react-i18next';
//styles
import layoutStyles from '../../assets/styles/layout';
import buttonStyles from '../../assets/styles/button';
import travelStyles from '../../assets/styles/travel';
//component
import Header from '../../components/Inc/HeaderComponent'; //hearder
import Text from '../../components/Inc/TextComponent'; //font
import ButtonComponent from '../../components/Inc/ButtonComponent'; //button component
import NearbyHotels from './NearbyHotels';
import {useDispatch, useSelector} from 'react-redux';
import {recommandedTravelCreators} from './redux/recommandedTravel.action';
import Tags from './components/tags';
import Travels from './components/travels';
import RecommandedTourLoader from '../../components/skeltonLoaders/recommandedTours';

const RecommendList = ({navigation, route}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [index, setIndex] = useState(0);
  const [selectedTag, setSelectedTag] = useState('전체');
  const height = Dimensions.get('window').height;
  const {t, i18n} = useTranslation();
  const selectedLanguageCode = i18n.language;
  const dispatch = useDispatch();
  const {recommandedTags, recommandedTravels} = useSelector(
    state => state?.recommandedTravels,
  );
  const {recommandedTravelLoading} = useSelector(state => state?.loadingStates);

  const travelTags = ['전체', '경포대', '강릉'];

  if (Platform.OS === 'android') {
    StatusBar.setBackgroundColor('#000');
    // StatusBar.setTranslucent(false);
    StatusBar.setBarStyle('light-content');
  }
  useEffect(() => {
    dispatch(
      recommandedTravelCreators.tagsList({
        lang: selectedLanguageCode,
      }),
    );
  }, []);

  useEffect(() => {
    dispatch(
      recommandedTravelCreators.travelList({
        lang: selectedLanguageCode,
        tag: selectedTag,
      }),
    );
  }, [selectedTag]);

  const handleScroll = event => {
    const contentHeight = event.nativeEvent.layoutMeasurement.width;
    const contentOffset = event.nativeEvent.contentOffset.x;
    if (contentOffset % contentHeight !== 0 && Platform.OS === 'ios') {
      return;
    }
    const round = Math.round(contentOffset / contentHeight);

    const visibleIndex = Math.floor(round);
    setIndex(visibleIndex);
  };

  return (
    <SafeAreaView style={[layoutStyles.container, layoutStyles.containerBlack]}>
      <StatusBar
        translucent={false}
        backgroundColor={'#000'}
        barStyle={'light-content'}
      />
      <View style={layoutStyles.containerBlack}>
        <Header title={t('common:recommandedTour')} />
        <ScrollView>
          <Text style={travelStyles.pgTitle}>
            {t('common:overseasTravelList')}
          </Text>
          <View>
            <FlatList
              horizontal
              data={travelTags}
              contentContainerStyle={{marginLeft: 10}}
              renderItem={({item, index}) => {
                return (
                  <Tags
                    tag={item}
                    selectedTag={selectedTag}
                    setSelectedTag={setSelectedTag}
                  />
                );
              }}
            />
            <View style={{marginTop: 20}}>
              <FlatList
                data={
                  recommandedTravelLoading
                    ? []
                    : recommandedTravels?.data?.dataList
                }
                horizontal
                // keyExtractor={(item) => console.log(item.idx)}
                renderItem={({item, index}) => {
                  return <Travels travel={item} />;
                }}
                pagingEnabled
                onScroll={handleScroll}
                scrollEventThrottle={16}
                ListEmptyComponent={
                  recommandedTravelLoading ? <RecommandedTourLoader /> : null
                }
              />
            </View>
          </View>
        </ScrollView>
        <ButtonComponent
          title={t('common:chechOutNearbyHotels')}
          style={[buttonStyles.bgBlue, buttonStyles.btnBdrNone]}
          textType={[buttonStyles.fontWhite]}
          onPress={() => {
            setModalVisible(true);
          }}
        />
      </View>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(false);
        }}>
        <View
          style={{
            width: '100%',
            height: height,
            justifyContent: 'flex-end',
          }}>
          <View
            style={{
              width: '100%',
              height: Platform.OS === 'ios' ? height - 60 : height,
              borderTopStartRadius: 20,
              borderTopEndRadius: 20,
            }}>
            {modalVisible ? (
              <NearbyHotels
                modalVisible={modalVisible}
                setModalVisible={setModalVisible}
                title={t('common:recommandedNearbyHotels')}
                id={recommandedTravels?.data?.dataList[index]?.idx}
              />
            ) : null}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default RecommendList;
