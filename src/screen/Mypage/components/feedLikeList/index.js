import React, {useEffect} from 'react';
import {
  View,
  Text,
  FlatList,
  Dimensions,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import layoutStyles from '../../../../assets/styles/layout';
import FastImage from 'react-native-fast-image';
import {useTranslation} from 'react-i18next';
import {useSelector, useDispatch} from 'react-redux';
import {myPageCreators} from '../../redux/myPage.action';
import FeedItem from '../../../Feed/_feedList';
import {FeedListLoader} from '../../../../components/skeltonLoaders/feedLoader/feedListLoader';
import {feedCreators} from '../../../Feed/redux/feed.action';
import {useNavigation} from '@react-navigation/native';

const FeedLikeList = () => {
  const {feedList, feedListResponse} = useSelector(state => state.feedStates);
  const {feedLikedListLoading} = useSelector(state => state?.loadingStates);
  const {t, i18n} = useTranslation();
  const dispatch = useDispatch();
  const screenWidth = Dimensions.get('window').width;
  const selectedLanguageCode = i18n.language;
  const navigation = useNavigation();

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      dispatch(feedCreators.emptyFeedView());
      dispatch(
        feedCreators.feedLikeList({
          per_page: 10,
          curr_pgae: 1,
          lang: selectedLanguageCode,
        }),
      );
    });

    return unsubscribe;
  }, [navigation]);

  const emptyComponent = () => {
    return (
      <View style={[layoutStyles.noContWrap]}>
        <FastImage
          source={require('../../../../assets/img/img_noplan.png')}
          style={layoutStyles.noplanImg}
        />
        <Text style={layoutStyles.commentTxt}>{t('common:noHistory')}</Text>
      </View>
    );
  };

  return (
    <SafeAreaView>
      {feedLikedListLoading ? (
        <FeedListLoader />
      ) : (
        <>
          <View style={styles.countView}>
            <Text style={styles.countText}>{t('common:total')}</Text>
            <Text style={[styles.countText, styles.countColor]}>
              {''} {feedListResponse?.data?.totalCnt} {t('common:totalCases')}
            </Text>
          </View>
          {/*Fedd list*/}
          <View style={styles.feedListView}>
            <View
              style={{
                width: '95%',
              }}>
              {/*list item*/}
              <FlatList
                data={feedList}
                keyExtractor={item => item?.feed_id}
                showsVerticalScrollIndicator={false}
                numColumns={2}
                renderItem={({item}) => (
                  <FeedItem
                    height={260}
                    line={2}
                    item={item}
                    view_by={'mypage'}
                    feedType={styles.feedItemS}
                    route={'MyActivity'}
                  />
                )}
                contentContainerStyle={{paddingBottom: 250}}
                ListEmptyComponent={
                  <View
                    style={{
                      width: screenWidth / 1.1,
                    }}>
                    <View style={[layoutStyles.noContWrap]}>
                      <FastImage
                        source={require('../../../../assets/img/img_noplan.png')}
                        style={layoutStyles.noplanImg}
                      />
                      <Text style={layoutStyles.commentTxt}>
                        {t('common:noFeed')}
                      </Text>
                    </View>
                  </View>
                }
              />
            </View>
          </View>
        </>
      )}
    </SafeAreaView>
  );
};

export default FeedLikeList;

const styles = StyleSheet.create({
  countView: {flexDirection: 'row', marginVertical: 20, marginLeft: 20},
  countText: {fontSize: 14, fontWeight: 'bold'},
  countColor: {color: 'blue'},
  feedListView: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  feedItemS: {
    width: '47%',
    marginRight: '5%',
    marginBottom: '5%',
  },
});
