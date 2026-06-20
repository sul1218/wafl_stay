import React, {useEffect, useState} from 'react';
import {View, Text, TouchableOpacity, FlatList} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import layoutStyles from '../../../assets/styles/layout';
import communityStyles from '../../../assets/styles/community';
import {mainPageCreators} from '../../main/redux/mainPage.action';
import FullImgUri from '../../../components/Inc/fullImgURIComponent'; //thumnail
import HotelListLoader from '../../../components/skeltonLoaders/hotelListLoader';
import EmptyComponent from '../../../components/Inc/EmptyComponent';
import {useNavigation} from '@react-navigation/native';

const Events = () => {
  const {t, i18n} = useTranslation();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const selectedLanguageCode = i18n.language;
  const {currentEvents} = useSelector(state => state.mainPage);
  const {onGoingEventLoading} = useSelector(state => state?.loadingStates);
  const [eventType, setEventType] = useState('Participation');

  const tabs = [
    {
      title: t('common:ongoingEvent'),
      type: 'Participation',
      id: '1',
    },
    {
      title: t('common:endedEvent'),
      type: 'completed',
      id: '2',
    },
  ];

  useEffect(() => {
    dispatch(
      mainPageCreators.ongoingEvents({
        lang: selectedLanguageCode,
        type: eventType,
      }),
    );
  }, [eventType]);

  const renderEvents = ({item}) => {
    return (
      <View style={communityStyles.item}>
        <TouchableOpacity
          onPress={() => navigation.navigate('EventDetail', item?.idx)}>
          <View style={communityStyles.imgWrap}>
            <FullImgUri
              style={communityStyles.imgEventBanner}
              source={item?.img_url}
            />
            {eventType === 'Participation' ? null : (
              <View style={[layoutStyles.bgFinish, communityStyles.bgFinish]}>
                <Text style={communityStyles.bgFinishTxt}>
                  {t('common:end')}
                </Text>
              </View>
            )}
          </View>
          <View style={communityStyles.textWrap}>
            {/* <Text style={communityStyles.title}>
              빈원더스 3개 지점, 빈펄 사파리 추가 12% 할인코드 + 카카오페이머니
              결제 혜택까지빈원더스 3개 지점, 빈펄 사파리 추가 12% 할인코드 +
              카카오페이머니 결제 혜택까지
            </Text> */}
            <Text style={communityStyles.date}>
              {item?.stdate}~{item?.eddate}
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View>
      {/* Sub Tabs */}
      <View style={[layoutStyles.tab, communityStyles.tab]}>
        {tabs.map(tab => {
          return (
            <TouchableOpacity
              onPress={() => setEventType(tab?.type)}
              style={[
                layoutStyles.link,
                tab?.type === eventType ? layoutStyles.isSelected : null,
              ]}>
              <Text
                style={[
                  layoutStyles.linkTxt,
                  tab?.type === eventType ? layoutStyles.isSelectedTxt : null,
                ]}>
                {tab?.title}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Events List */}
      <View style={[layoutStyles.boardTop24, layoutStyles.centerPadding]}>
        <FlatList
          data={onGoingEventLoading ? [] : currentEvents?.dataList}
          showsVerticalScrollIndicator={false}
          renderItem={renderEvents}
          ListEmptyComponent={
            onGoingEventLoading ? (
              <HotelListLoader />
            ) : (
              <EmptyComponent children={t('common:noEvent')} />
            )
          }
        />
      </View>
    </View>
  );
};

export default Events;
