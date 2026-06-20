import React, {useEffect} from 'react';
import {View, Text, TouchableOpacity, FlatList} from 'react-native';
import FastImage from 'react-native-fast-image';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import mainStyles from '../../../../assets/styles/main';
import {useDispatch, useSelector} from 'react-redux';
import {mainPageCreators} from '../../redux/mainPage.action';
import PopularFeedsLoader from '../../../../components/skeltonLoaders/popularFeedsLoader';

const OnGoingEvents = () => {
  const navigation = useNavigation();
  const {t, i18n} = useTranslation();
  const dispatch = useDispatch();
  const selectedLanguageCode = i18n.language;
  const {currentEvents} = useSelector(state => state.mainPage);
  const {onGoingEventLoading} = useSelector(state => state?.loadingStates);

  useEffect(() => {
    dispatch(
      mainPageCreators.ongoingEvents({
        lang: selectedLanguageCode,
        type: 'Participation',
      }),
    );
  }, []);

  const renderEvents = ({item, index}) => {
    return (
      <TouchableOpacity
        onPress={() => navigation.navigate('Event1', item?.idx)}
        style={{width: 170, marginRight: 10}}>
        <FastImage
          source={{uri: item?.img_url}}
          style={mainStyles.eventThumb}
        />
        <View style={mainStyles.eventInfo}>
          <Text style={mainStyles.eventTit} ellipsizeMode="tail">
            {/* {t('common:event1Title')} */}
            {item?.title}
          </Text>
          <Text style={mainStyles.eventTit} ellipsizeMode="tail">
            {/* {t('common:event1SubTitle')} */}
            {/* {item?.content} */}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };
  return (
    <View style={mainStyles.mainContWrap}>
      <View style={mainStyles.titBox}>
        <Text style={mainStyles.tit}>{t('common:ongoingEvent')}</Text>
      </View>
      <View>
        {onGoingEventLoading ? (
          <PopularFeedsLoader />
        ) : (
          <FlatList
            data={currentEvents?.dataList}
            horizontal
            renderItem={renderEvents}
          />
        )}
      </View>
    </View>
  );
};

export default OnGoingEvents;
