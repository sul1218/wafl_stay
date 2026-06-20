import React, {useEffect, useState} from 'react';
import {
  View,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Platform,
  FlatList,
} from 'react-native';
import {useTranslation} from 'react-i18next';
import layoutStyles from '../../assets/styles/layout';
import textStyles from '../../assets/styles/text';
import myStyles from '../../assets/styles/mypage';
import communityStyles from '../../assets/styles/community';
import Text from '../../components/Inc/TextComponent';
import Header from '../../components/Inc/HeaderComponent';
import Dropdown from '../../components/Inc/Dropdown';
import FullImg from '../../components/Inc/fullImgComponent'; //thumnail
import FastImage from 'react-native-fast-image';
import {useDispatch, useSelector} from 'react-redux';
import {myPageCreators} from './redux/myPage.action';
import HotelListLoader from '../../components/skeltonLoaders/hotelListLoader';
import EmptyComponent from '../../components/Inc/EmptyComponent';

const EventList = ({navigation, route}) => {
  const {t, i18n} = useTranslation();
  const [eventType, setEventType] = useState('Participation');

  const dispatch = useDispatch();
  const selectedLanguageCode = i18n.language;
  const {userEvents} = useSelector(state => state.userPage);
  const {userDetails} = useSelector(state => state.user);
  const {eventsListLoading} = useSelector(state => state?.loadingStates);
  console.log('xxx--->>>userDetail', eventsListLoading);

  useEffect(() => {
    dispatch(
      myPageCreators.userEvents({
        lang: selectedLanguageCode,
        guban: eventType,
        user_seq: userDetails?.user_seq,
      }),
    );
  }, [eventType]);
  const tabs = [
    {
      title: t('common:participating'),
      type: 'Participation',
      id: '1',
    },
    {
      title: t('common:completed'),
      type: 'completed',
      id: '2',
    },
  ];

  const renderEvents = ({item}) => {
    return (
      <View style={communityStyles.item}>
        <TouchableOpacity
          onPress={() => navigation.navigate('EventDetail', item?.idx)}>
          <View style={communityStyles.imgWrap}>
            <FullImg
              style={communityStyles.imgEventBanner}
              source={require('../../assets/img/img_event_banner.png')}
            />
            <View style={[layoutStyles.bgFinish, communityStyles.bgFinish]}>
              <Text style={communityStyles.bgFinishTxt}>{t('common:end')}</Text>
            </View>
          </View>
          <View style={communityStyles.textWrap}>
            <Text style={communityStyles.title}>
              {item?.title}
              {item?.title_sub}
            </Text>
            <Text style={communityStyles.date}>
              {item?.stdate}~{item?.eddate}
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    );
  };

  if (Platform.OS === 'android') {
    StatusBar.setBackgroundColor('#000');
    // StatusBar.setTranslucent(false);
    StatusBar.setBarStyle('light-content');
  }

  return (
    <SafeAreaView style={[layoutStyles.container, layoutStyles.containerBlack]}>
      <StatusBar
        translucent={false}
        backgroundColor={'#000'}
        barStyle={'light-content'}
      />
      <View style={layoutStyles.container}>
        <Header title={t('common:participatedEvent')} />
        <View style={[layoutStyles.tab, communityStyles.tab]}>
          {/* tab selected : add 'layoutStyles.isSelected, layoutStyles.isSelectedTxt' */}
          {tabs?.map(tab => {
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
          {/* <TouchableOpacity style={[layoutStyles.link]}>
            <Text style={[layoutStyles.linkTxt]}>{t('common:completed')}</Text>
          </TouchableOpacity> */}
        </View>
        <View style={[layoutStyles.paddingWrap]}>
          <Text style={[myStyles.walletTxt2, textStyles.bold]}>
            {t('common:total')}{' '}
            <Text style={[textStyles.blueBold]}>
              {eventsListLoading ? 0 : userEvents?.totalCnt}{' '}
              {t('common:totalCases')}
            </Text>
          </Text>
          <View style={myStyles.listWrap}>
            <FlatList
              data={eventsListLoading ? [] : userEvents?.dataList}
              renderItem={renderEvents}
              showsVerticalScrollIndicator={false}
              ListEmptyComponent={
                eventsListLoading ? (
                  <HotelListLoader />
                ) : (
                  <EmptyComponent children={t('common:noEvent')} />
                )
              }
            />
          </View>
        </View>
        {/* <ScrollView>
          <View style={layoutStyles.pageBottom}>
          
            data list
         
              <View style={myStyles.listWrap}>
                <View style={communityStyles.item}>
                  <TouchableOpacity
                    onPress={() => navigation.navigate('EventDetail')}>
                    <View style={communityStyles.imgWrap}>
                      <FullImg
                        style={communityStyles.imgEventBanner}
                        source={require('../../assets/img/img_event_banner.png')}
                      />
                      <View
                        style={[
                          layoutStyles.bgFinish,
                          communityStyles.bgFinish,
                        ]}>
                        <Text style={communityStyles.bgFinishTxt}>
                          {t('common:end')}
                        </Text>
                      </View>
                    </View>
                    <View style={communityStyles.textWrap}>
                      <Text style={communityStyles.title}>
                        빈원더스 3개 지점, 빈펄 사파리 추가 12% 할인코드 +
                        카카오페이머니 결제 혜택까지빈원더스 3개 지점, 빈펄
                        사파리 추가 12% 할인코드 + 카카오페이머니 결제 혜택까지
                      </Text>
                      <Text style={communityStyles.date}>
                        2023.03.01~2023.05.01
                      </Text>
                    </View>
                  </TouchableOpacity>
                </View>
                <View style={communityStyles.item}>
                  <TouchableOpacity
                    onPress={() => navigation.navigate('EventDetail')}>
                    <View style={communityStyles.imgWrap}>
                      <FullImg
                        style={communityStyles.imgEventBanner}
                        source={require('../../assets/img/img_event_banner.png')}
                      />
                    </View>
                    <View style={communityStyles.textWrap}>
                      <Text style={communityStyles.title}>
                        빈원더스 3개 지점, 빈펄 사파리 추가 12% 할인코드 +
                        카카오페이머니 결제 혜택까지
                      </Text>
                      <Text style={communityStyles.date}>
                        2023.03.01~2023.05.01
                      </Text>
                    </View>
                  </TouchableOpacity>
                </View>
                <View style={communityStyles.item}>
                  <TouchableOpacity
                    onPress={() => navigation.navigate('EventDetail')}>
                    <View style={communityStyles.imgWrap}>
                      <FullImg
                        style={communityStyles.imgEventBanner}
                        source={require('../../assets/img/img_event_banner.png')}
                      />
                    </View>
                    <View style={communityStyles.textWrap}>
                      <Text style={communityStyles.title}>
                        빈원더스 3개 지점, 빈펄 사파리 추가 12% 할인코드 +
                        카카오페이머니 결제 혜택까지
                      </Text>
                      <Text style={communityStyles.date}>
                        2023.03.01~2023.05.01
                      </Text>
                    </View>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        </ScrollView> */}
      </View>
    </SafeAreaView>
  );
};
export default EventList;
