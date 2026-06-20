import React, {useState, useEffect} from 'react';
import {View, Text, FlatList, Dimensions, TouchableOpacity} from 'react-native';
import {useTranslation} from 'react-i18next';
import FeedItem from '../../_feed';
import Dropdown from '../../../../components/Inc/Dropdown';
import layoutStyles from '../../../../assets/styles/layout';
import buttonStyles from '../../../../assets/styles/button';
import myStyles from '../../../../assets/styles/mypage';
import {useDispatch, useSelector} from 'react-redux';
import {myPageCreators} from '../../redux/myPage.action';
import {FeedListLoader} from '../../../../components/skeltonLoaders/feedLoader/feedListLoader';
import FastImage from 'react-native-fast-image';
import {feedCreators} from '../../../Feed/redux/feed.action';
import {useNavigation} from '@react-navigation/native';
import feedListStyles from '../../../../assets/styles/feedList'; //list styles
import ButtonComponent from '../../../../components/Inc/ButtonComponent';
import {FlatGrid} from 'react-native-super-grid';
import {createImageProgress} from 'react-native-image-progress';

const MyFeeds = ({route, user_seq, checkCondition, screen}) => {
  const {t, i18n} = useTranslation();
  const navigation = useNavigation();
  const {loginUser, userDetails} = useSelector(state => state.user);
  const dispatch = useDispatch();
  const data = [
    {label: t('common:recent'), value: '0'},
    {label: t('common:orderToWish'), value: '1'},
    {label: t('common:feedReservationOrder'), value: '2'},
  ];

  const [selected, setSelected] = useState({});
  const selectedLanguageCode = i18n.language;
  const {myFeedsListLoading} = useSelector(state => state.loadingStates);
  const {feedsList} = useSelector(state => state.userPage);
  const {feedList} = useSelector(state => state.feedStates);
  const view_by =
    user_seq === userDetails?.user_seq || checkCondition
      ? 'mypage'
      : 'yourpage';
  const CustomFastImage = createImageProgress(FastImage);
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      dispatch(
        myPageCreators.myFeedsList({
          data: {
            per_page: encodeURIComponent(JSON.stringify(10)),
            curr_pgae: encodeURIComponent(JSON.stringify(0)),
            sort_by: 'mypage',
          },
        }),
      );
      dispatch(
        feedCreators.feedLinked({
          data: {
            user_seq: user_seq ? user_seq : userDetails?.user_seq,
            per_page: 10,
            curr_pgae: 1,
            sort_by: 'best',
          },
          lang: selectedLanguageCode,
        }),
      );
    });
    dispatch(feedCreators.emptyFeedDetail());

    return unsubscribe;
  }, [navigation]);
  const screenWidth = Dimensions.get('window').width;
  const {feedYourList, feedLinked} = useSelector(state => state.feedStates);
  const renderHeader = () => {
    return (
      <View style={{width: '100%', alignItems: 'center', marginBottom: 10}}>
        <View
          style={[
            buttonStyles.dropdownWrap,
            buttonStyles.dropdownFull,
            {marginBottom: 0},
          ]}>
          <Dropdown
            label={t('common:recent')}
            data={data}
            onSelect={setSelected}
          />
        </View>
      </View>
    );
  };
  let changeData = route?.feedUpload;
  return (
    <>
      {/*video thumbnail list*/}
      {/* {myFeedsListLoading ? (
        <FeedListLoader />
      ) : ( */}
      <FlatList
        data={[]}
        renderItem={null}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: 100}}
        ListHeaderComponent={
          <>
            {/*banner*/}
            <View style={myStyles.banner}>
              <FastImage
                source={require('../../../../assets/img/@banner.jpg')}
                style={[myStyles.bannerImg, {width: '100%'}]}
              />
            </View>
            <View style={{width: '100%', alignItems: 'center'}}>
              <FlatGrid
                // style={[layoutStyles.paddingWrap, {gap: 5}]}
                style={{width: '95%', gap: 5}}
                itemDimension={screenWidth / 4}
                data={
                  myFeedsListLoading
                    ? []
                    : checkCondition === true
                    ? feedsList?.dataList
                    : feedYourList?.dataList
                }
                showsVerticalScrollIndicator={false}
                keyExtractor={item => item?.feed_id}
                renderItem={({item}) => {
                  return (
                    <View style={{marginBottom: -8}}>
                      <FeedItem
                        aspectRatio={true}
                        line={2}
                        item={item}
                        view_by={'mypage'}
                        userScreen={screen}
                        route={'MyActivity'}
                        removedIcons={changeData}
                        user_seq={user_seq}
                        checkCondition={checkCondition}
                      />
                    </View>
                  );
                }}
                ListHeaderComponent={renderHeader}
                ListEmptyComponent={
                  !myFeedsListLoading ? (
                    <View style={[layoutStyles.noContWrap]}>
                      <FastImage
                        source={require('../../../../assets/img/img_noplan.png')}
                        style={layoutStyles.noplanImg}
                      />
                      <Text style={layoutStyles.commentTxt}>
                        {t('common:noFeed')}
                      </Text>
                    </View>
                  ) : (
                    <FeedListLoader />
                  )
                }
              />
            </View>
          </>
        }
        ListFooterComponent={
          <>
            {/*<TouchableOpacity style={myStyles.btnVideoUpload}>*/}
            {user_seq === userDetails?.user_seq || checkCondition ? (
              <TouchableOpacity
                style={myStyles.btnVideoUpload}
                onPress={() => {
                  screen === 'Main'
                    ? navigation.navigate('UploadMain', {
                        screen,
                      })
                    : screen === 'Feed'
                    ? navigation.navigate('Upload', {
                        screen,
                      })
                    : screen === 'MyActivity'
                    ? navigation.navigate('UploadActivity', {
                        screen,
                      })
                    : null;
                }}>
                <Text style={myStyles.btnVideoUploadText}>
                  {t('common:uploadVideo')}
                </Text>
                <FastImage
                  source={require('../../../../assets/img/icon_video.png')}
                  style={myStyles.iconVideoUpload}
                />
              </TouchableOpacity>
            ) : null}
            {/*</TouchableOpacity>*/}

            {/*my share video*/}
            <View style={myStyles.videoSecTit}>
              <FastImage
                source={require('../../../../assets/img/icon_video_black.png')}
                style={myStyles.iconVideoSecTit}
              />
              <Text style={myStyles.videoSecTitText}>
                {t('common:myShareVideo')}
              </Text>
              {changeData === true ? null : (
                <View style={myStyles.btnShareLink}>
                  <FastImage
                    source={require('../../../../assets/img/icon_share_link.png')}
                    style={myStyles.iconShareLink}
                  />
                  <Text style={myStyles.btnVShareLinkText}>
                    {t('common:shareVideoLink')}
                  </Text>
                </View>
              )}
            </View>
            <FlatList
              data={feedLinked?.dataList}
              showsVerticalScrollIndicator={false}
              renderItem={({item}) => {
                console.log('xx--xx--item', item);
                return (
                  <View style={myStyles.shareVideo}>
                    <View style={myStyles.shareVideoItem}>
                      <TouchableOpacity
                        onPress={() => {
                          screen === 'Main'
                            ? navigation.navigate('FeedVideoMain', {
                                feedId: item?.feed_id,
                                hotelId: item?.feed_hotel?.hotel_id,
                                item: item,
                                view_by: view_by,
                                screen: screen,
                              })
                            : screen === 'Feed'
                            ? navigation.navigate('FeedVideo', {
                                feedId: item?.feed_id,
                                hotelId: item?.feed_hotel?.hotel_id,
                                item: item,
                                view_by: view_by,
                                screen: screen,
                              })
                            : screen === 'MyActivity'
                            ? navigation.navigate('FeedVideo', {
                                feedId: item?.feed_id,
                                hotelId: item?.feed_hotel?.hotel_id,
                                item: item,
                                view_by: view_by,
                                screen: 'MyActivity',
                              })
                            : null;
                        }}>
                        <CustomFastImage
                          source={{uri: item?.feed_thumb}}
                          style={myStyles.shareVideoThumb}
                          indicator={() => (
                            <FastImage
                              source={require('../../../../assets/img/no-photos.png')}
                              style={{width: 100, height: 100}}
                              resizeMode="contain"
                            />
                          )}
                          renderError={() => (
                            <FastImage
                              source={require('../../../../assets/img/no-photos.png')}
                              style={{width: '100%', height: '100%'}}
                            />
                          )}
                        />
                      </TouchableOpacity>
                      <View style={myStyles.shareVideoInfo}>
                        <Text style={myStyles.shareVideoText}>
                          {item.feed_title}
                        </Text>
                        <ButtonComponent
                          onPress={() => {
                            if (screen === 'Feed') {
                              navigation.navigate('HDetailFeed', {
                                hotel_id: item?.feed_hotel?.hotel_id,
                              });
                            } else if (screen === 'Main') {
                              navigation.navigate('HDetail', {
                                hotel_id: item?.feed_hotel?.hotel_id,
                              });
                            } else if (screen === 'MyActivity') {
                              navigation.navigate('HDetailActivity', {
                                hotel_id: item?.feed_hotel?.hotel_id,
                              });
                            }
                          }}
                          style={[
                            buttonStyles.bgBlue,
                            buttonStyles.btnSs,
                            buttonStyles.many,
                          ]}
                          title={t('common:moreHotel')}
                          textType={[
                            buttonStyles.fontWhite,
                            buttonStyles.font12,
                          ]}
                        />
                      </View>
                    </View>
                  </View>
                );
              }}
              ListEmptyComponent={
                <View style={[layoutStyles.noContWrap]}>
                  <FastImage
                    source={require('../../../../assets/img/img_noplan.png')}
                    style={layoutStyles.noplanImg}
                  />
                  <Text style={layoutStyles.commentTxt}>
                    {t('common:noVidoe')}
                  </Text>
                </View>
              }
            />
            {/* <View style={myStyles.shareVideoItem}>
                  <FastImage
                    style={myStyles.shareVideoThumb}
                    source={require('../../../../assets/img/img_travel.jpg')}
                  />
                  <View style={myStyles.shareVideoInfo}>
                    <Text style={myStyles.shareVideoText} numberOfLines={2}>
                      전세계 딱 하나 있다는 7성급 호텔을 소개합니다.
                    </Text>
                    <ButtonComponent
                      onPress={() => navigation.navigate('Main')}
                      style={[
                        buttonStyles.bgGray,
                        buttonStyles.btnSs,
                        buttonStyles.many,
                      ]}
                      title={t('common:notlinked')}
                      textType={[buttonStyles.fontGray, buttonStyles.font12]}
                    />
                  </View>
                </View>
              </View> */}
          </>
        }
      />
      {/* )} */}
      {/*로더 밖*/}
      {user_seq === userDetails?.user_seq || checkCondition ? (
        <View style={feedListStyles.btnFeedUpWrap}>
          <ButtonComponent
            onPress={() => {
              screen === 'Main'
                ? navigation.navigate('UploadMain', {
                    screen,
                  })
                : screen === 'Feed'
                ? navigation.navigate('Upload', {
                    screen,
                  })
                : screen === 'MyActivity'
                ? navigation.navigate('UploadActivity', {
                    screen,
                  })
                : null;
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
      ) : null}
    </>
  );
};

export default MyFeeds;
