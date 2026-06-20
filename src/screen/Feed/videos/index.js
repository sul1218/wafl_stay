/* eslint-disable react-hooks/exhaustive-deps */
import React, {useCallback, useRef, useState, useEffect} from 'react';
import {
  FlatList,
  StyleSheet,
  View,
  Dimensions,
  StatusBar,
  Platform,
} from 'react-native';
import ShortItem from './components/ShortItem';
import {useDispatch, useSelector} from 'react-redux';
import {feedCreators} from '../redux/feed.action';
import YouTubeShortItems from './components/YouTubeShortItems';
import {getStatusBarHeight} from 'react-native-status-bar-height';
import {FeedVideoLoader} from '../../../components/skeltonLoaders/feedLoader/FeedVideoLoader';
import {useTranslation} from 'react-i18next';

function ShortsVideos(props) {
  const StatusBarHeight =
    Platform.OS === 'ios'
      ? getStatusBarHeight(true) + 30
      : StatusBar.currentHeight;
  const dispatch = useDispatch();
  const {i18n} = useTranslation();
  const selectedLanguageCode = i18n.language;
  let itemId = props?.itemId;
  let item = props?.item;
  const screenRoute = props?.screen;
  const flatListRef = useRef(null);
  const [visibleIndex, setVisibleIndex] = useState(0);
  const [muteVideo, setMuteVideo] = useState(false);
  const [page, setPage] = useState(1);

  const [layout, setLayout] = useState({
    height: 0,
    width: 0,
    x: 0,
    y: 0,
  });

  const {feedViewResponse} = useSelector(state => state.feedStates);
  const {feedViewLoading} = useSelector(state => state.loadingStates);
  useEffect(() => {
    dispatch(
      feedCreators.videoPlayed({
        feedId: itemId,
        feedIndex: 0,
        item: item,
      }),
    );
  }, [itemId]);

  const {feedView} = useSelector(state => state.feedStates);

  const handleScroll = event => {
    const contentHeight = event.nativeEvent.layoutMeasurement.height;
    const contentOffset = event.nativeEvent.contentOffset.y;
    if (contentOffset % contentHeight !== 0 && Platform.OS === 'ios') {
      return;
    }

    const round = Math.round(contentOffset / contentHeight);

    const visibleIndex = Math.floor(round);

    dispatch(
      feedCreators.videoPlayed({
        item: feedView[visibleIndex],
        feedId: feedView[visibleIndex]?.feed_id,
        feedIndex: visibleIndex,
      }),
    );
    setMuteVideo(false);
  };

  const onEndReached = () => {
    dispatch(
      feedCreators.feedViewAction({
        data: {
          feedId: itemId,
          hotelId: props?.hotel_id,
          per_page: 10,
          curr_page: page + 1,
          lang: selectedLanguageCode,
          concat: true,
          view_by: props?.view_by,
        },
      }),
    );
    setPage(page + 1);
  };

  const renderVideos = useCallback(
    (item, index) => {
      return item?.feed_type === 'youtube' ? (
        <YouTubeShortItems
          index={index}
          url={item.feed_uri}
          paused={true}
          layout={layout}
          playing={false}
          visible={index === visibleIndex}
        />
      ) : (
        <ShortItem
          feedView={feedView}
          index={index}
          item={item}
          screen={screenRoute}
          paused={index !== visibleIndex}
          layout={layout}
          muteVideo={muteVideo}
          playing={index === visibleIndex}
          visible={index === visibleIndex}
        />
      );
    },
    [feedView],
  );

  return (
    <View
      style={styles.container}
      onLayout={e => {
        setLayout(e.nativeEvent.layout);
      }}>
      <FlatList
        ref={flatListRef}
        data={feedViewLoading && page == 1 ? null : feedView}
        ListEmptyComponent={feedViewLoading ? <FeedVideoLoader /> : null}
        ListFooterComponent={
          feedViewLoading && page > 1 ? <FeedVideoLoader /> : null
        }
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        keyExtractor={item => item?.id}
        refreshing={false}
        onEndReachedThreshold={0.1}
        onEndReached={() =>
          feedViewResponse?.tot_page === page ? null : onEndReached()
        }
        decelerationRate="fast"
        renderItem={({item, index}) => {
          return renderVideos(item, index);
        }}
        onScrollBeginDrag={() => {
          setMuteVideo(true);
        }}
        pagingEnabled
        onScroll={handleScroll}
        scrollEventThrottle={16}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#fff'},
});

export default ShortsVideos;
