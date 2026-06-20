import React, {useState, useRef, useEffect} from 'react';
import {View, Text, FlatList} from 'react-native';
import {useTranslation} from 'react-i18next';
import FeedItem from '../../_feed';
import Dropdown from '../../../../components/Inc/Dropdown';
import layoutStyles from '../../../../assets/styles/layout';
import buttonStyles from '../../../../assets/styles/button';
import myStyles from '../../../../assets/styles/mypage';
import ButtonFeed from '../../../../components/Inc/ButtonFeed';
import ButtonTop from '../../../../components/Inc/ButtonTop';
import {useDispatch, useSelector} from 'react-redux';
import {myPageCreators} from '../../redux/myPage.action';
import {FeedListLoader} from '../../../../components/skeltonLoaders/feedLoader/feedListLoader';
import FastImage from 'react-native-fast-image';
import {feedCreators} from '../../../Feed/redux/feed.action';
import {useNavigation} from '@react-navigation/native';
import feedListStyles from '../../../../assets/styles/feedList'; //list styles
import ButtonComponent from '../../../../components/Inc/ButtonComponent';

const MyFeeds = () => {
  const {t, i18n} = useTranslation();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const data = [
    {label: t('common:recent'), value: '0'},
    {label: t('common:orderToWish'), value: '1'},
    {label: t('common:feedReservationOrder'), value: '2'},
  ];
  const [selected, setSelected] = useState({});
  const scrollRef = useRef();
  const scrollTop = () => {
    scrollRef.current.scrollTo({
      x: 0, // Required
      y: 0, // Required
      animated: true,
    });
  };
  const {myFeedsListLoading} = useSelector(state => state.loadingStates);
  const {feedsList} = useSelector(state => state.userPage);
  const {feedList} = useSelector(state => state.feedStates);
  useEffect(() => {
    dispatch(
      myPageCreators.myFeedsList({
        data: {
          per_page: encodeURIComponent(JSON.stringify(10)),
          curr_pgae: encodeURIComponent(JSON.stringify(0)),
          sort_by: encodeURIComponent(JSON.stringify('best')),
        },
      }),
    );
  }, []);
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      // dispatch(feedCreators.emptyFeedView());
    });

    return unsubscribe;
  }, [navigation]);

  const renderHeader = () => {
    return (
      <View style={[layoutStyles.paddingWrap, {marginBottom: 10}]}>
        <View style={[buttonStyles.dropdownWrap, buttonStyles.dropdownFull]}>
          <Dropdown
            label={t('common:recent')}
            data={data}
            onSelect={setSelected}
          />
        </View>
      </View>
    );
  };
  return (
    <>
      {myFeedsListLoading ? (
        <FeedListLoader />
      ) : (
        <FlatList
          ref={scrollRef}
          data={feedsList?.dataList}
          showsVerticalScrollIndicator={false}
          keyExtractor={item => item?.feed_id}
          numColumns={2}
          renderItem={({item}) => {
            return <FeedItem height={240} line={2} item={item} />;
          }}
          ListHeaderComponent={renderHeader}
          ListFooterComponent={
            <View style={{height: 50, width: '100%'}}></View>
          }
          ListEmptyComponent={
            <View style={[layoutStyles.noContWrap]}>
              <FastImage
                source={require('../../../../assets/img/img_noplan.png')}
                style={layoutStyles.noplanImg}
              />
              <Text style={layoutStyles.commentTxt}>{t('common:noFeed')}</Text>
            </View>
          }
        />
      )}
      <View style={feedListStyles.btnFeedUpWrap}>
        <ButtonComponent
          onPress={() => {
            navigation.navigate('Upload');
          }}
          style={[buttonStyles.bgBlue, feedListStyles.btnFeedUp]}
          beforeIcon={require('../../../../assets/img/icon_feed.png')}
          beforeIconType={feedListStyles.btnFeedUpIcon}
          textType={[buttonStyles.fontWhite, feedListStyles.btnFeedUpText]}>
          {t('common:feed')}
          {'\n'}
          {t('common:upload')}
        </ButtonComponent>
      </View>
      <ButtonTop onPress={scrollTop} />
    </>
  );
};

export default MyFeeds;
