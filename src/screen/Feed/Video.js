import React, {useEffect, useMemo} from 'react';
import {
  SafeAreaView,
  BackHandler,
  StatusBar,
  View,
  Platform,
  Dimensions,
} from 'react-native';
import layoutStyles from '../../assets/styles/layout';
import {useDispatch} from 'react-redux';
import {feedCreators} from './redux/feed.action';
import ShortsVideos from './videos/index';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';

const FeedVideo = props => {
  const dispatch = useDispatch();
  const {i18n} = useTranslation();
  const selectedLanguageCode = i18n.language;
  // const {feedId, hotelId} = props?.route?.params;
  const itemId = props?.route?.params?.feedId;
  const item = props?.route?.params?.item;
  const hotelId = props?.route?.params?.hotelId;
  const screen = props?.route?.params?.screen;
  const view_by = props?.route?.params?.view_by;

  const windowHeight = Dimensions.get('window').height;
  const navigation = useNavigation();
  // useEffect(() => {

  // }, []);
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      props?.route?.params?.title?.dis
        ? dispatch(
            feedCreators.videoPlayed({
              feedId: props?.route?.params?.title?.feedId,
              feedIndex: 0,
              item: item,
            }),
          )
        : null;
      dispatch(
        feedCreators.feedViewAction({
          data: {
            feedId: itemId,
            hotelId: hotelId,
            per_page: 10,
            curr_page: 1,
            view_by: view_by,
            lang: selectedLanguageCode,
          },
        }),
      );
    });

    return unsubscribe;
  }, [props, navigation]);

  if (Platform.OS === 'android') {
    StatusBar.setBackgroundColor('#000');
    // StatusBar.setTranslucent(false);
    StatusBar.setBarStyle('light-content');
  }

  return useMemo(
    () => (
      <View style={{height: windowHeight}}>
        <StatusBar hidden={true} />
        <View style={{flex: 1, backgroundColor: '#000'}}>
          {/* 컨텐츠 내용 삽입 시작*/}
          <ShortsVideos
            itemId={itemId}
            item={item}
            screen={screen}
            hotel_id={hotelId}
            view_by={view_by}
          />
          {/* 컨텐츠 내용 삽입 끝*/}
        </View>
      </View>
    ),
    [itemId],
  );
};

export default FeedVideo;
