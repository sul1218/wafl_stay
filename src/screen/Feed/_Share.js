import React from 'react';
import {View, TouchableOpacity} from 'react-native';
import Text from '../../components/Inc/TextComponent';
import {useTranslation} from 'react-i18next';

import modalStyles from '../../assets/styles/modal';
import feedVStyles from '../../assets/styles/feedVideo';
import FastImage from 'react-native-fast-image';
import Clipboard from '@react-native-community/clipboard';
import KakaoShareLink from 'react-native-kakao-share-link';

const Share = ({
  Feed,
  setmodalVisibleShare,
  hotelDetail,
  magazine,
  thumbNail,
}) => {
  const {t, i18n} = useTranslation();

  const copyToClipboard = () => {
    const text = Feed
      ? `waflrn://FeedVideo/${Feed.item.feed_id}/${Feed.hotelId}`
      : hotelDetail?.hotel_id
      ? `waflrn://HDetail/${hotelDetail.hotel_id}/Main/false`
      : `waflrn:/Magazine${magazine}/Main/false`;
    Clipboard.setString(text);
    setmodalVisibleShare(false);
    // showToast();
  };

  return (
    <View style={feedVStyles.shareContainer}>
      <Text style={modalStyles.bottomTitle}>{t('common:share')}</Text>
      {Feed ? (
        <TouchableOpacity
          style={feedVStyles.shareBtn}
          onPress={async () => {
            try {
              const feed_id = Feed.item.feed_id;
              const hotel_id = Feed.hotelId;
              const response = await KakaoShareLink.sendFeed({
                content: {
                  title: Feed.item.feed_desc,
                  imageUrl: Feed.item.feed_thumb,
                  link: {
                    webUrl: 'https://developers.kakao.com/',
                    mobileWebUrl: 'https://developers.kakao.com/',
                  },
                  description: 'description',
                },
                social: {
                  commentCount: Feed.item.feed_comments,
                  likeCount: Feed.item.feed_favor,
                },
                buttons: [
                  {
                    title: '앱에서 보기',
                    link: {
                      androidExecutionParams: [
                        {key: 'tab', value: 'FeedVideo'},
                        {key: 'feedId', value: String(feed_id)},
                        {key: 'hotelId', value: String(hotel_id)},
                      ],
                      iosExecutionParams: [
                        {key: 'tab', value: 'FeedVideo'},
                        {key: 'feedId', value: String(feed_id)},
                        {key: 'hotelId', value: String(hotel_id)},
                      ],
                    },
                  },
                ],
              });
              setmodalVisibleShare(false);
            } catch (e) {
              console.error(e);
              console.error(e.message);
            }
          }}>
          <FastImage
            source={require('../../assets/img/sns_kakao.png')}
            style={feedVStyles.shareKakao}
          />
          <Text style={feedVStyles.shareText}>{t('common:shareKakao')}</Text>
        </TouchableOpacity>
      ) : hotelDetail ? (
        <TouchableOpacity
          style={feedVStyles.shareBtn}
          onPress={async () => {
            try {
              const response = await KakaoShareLink.sendCommerce({
                content: {
                  title: hotelDetail.hotel_name,
                  imageUrl: hotelDetail.hotel_thumb,
                  link: {
                    webUrl: 'https://developers.kakao.com/',
                    mobileWebUrl: 'https://developers.kakao.com/',
                  },
                  description: 'description',
                },
                commerce: {
                  regularPrice: hotelDetail.hotel_day_amt,
                  // discountPrice: 80000,
                  // discountRate: 20,
                },
                buttons: [
                  {
                    title: '앱에서 보기',
                    link: {
                      androidExecutionParams: [
                        {key: 'tab', value: 'HDetail'},
                        {key: 'hotel_id', value: hotelDetail.hotel_id},
                        {key: 'screen', value: 'Main'},
                        {key: 'routeFlag', value: 'false'},
                      ],
                      iosExecutionParams: [
                        {key: 'tab', value: 'HDetail'},
                        {key: 'hotel_id', value: hotelDetail.hotel_id},
                        {key: 'screen', value: 'Main'},
                        {key: 'routeFlag', value: 'false'},
                        // { key: 'key2', value: 'value2' },
                      ],
                    },
                  },
                  // {
                  //   title: '웹에서 보기',
                  //   link: {
                  //     webUrl: 'https://developers.kakao.com/',
                  //     mobileWebUrl: 'https://developers.kakao.com/',
                  //   },
                  // },
                ],
              });
              setmodalVisibleShare(false);
            } catch (e) {
              console.error(e);
              console.error(e.message);
            }
          }}>
          <FastImage
            source={require('../../assets/img/sns_kakao.png')}
            style={feedVStyles.shareKakao}
          />
          <Text style={feedVStyles.shareText}>{t('common:shareKakao')}</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          style={feedVStyles.shareBtn}
          onPress={async () => {
            try {
              const response = await KakaoShareLink.sendCommerce({
                content: {
                  title: 'Magazine',
                  imageUrl: thumbNail?.img_url,
                  link: {
                    webUrl: 'https://developers.kakao.com/',
                    mobileWebUrl: 'https://developers.kakao.com/',
                  },
                  description: 'description',
                },
                commerce: {
                  regularPrice: 70000,
                  discountPrice: 80000,
                  discountRate: 20,
                },
                buttons: [
                  {
                    title: '앱에서 보기',
                    link: {
                      androidExecutionParams: [
                        {key: 'tab', value: 'HDetail'},
                        {key: 'hotel_id', value: hotelDetail.hotel_id},
                        {key: 'screen', value: 'Main'},
                        {key: 'routeFlag', value: 'false'},
                      ],
                      iosExecutionParams: [
                        {key: 'tab', value: 'HDetail'},
                        {key: 'hotel_id', value: hotelDetail.hotel_id},
                        {key: 'screen', value: 'Main'},
                        {key: 'routeFlag', value: 'false'},
                        // { key: 'key2', value: 'value2' },
                      ],
                    },
                  },
                  // {
                  //   title: '웹에서 보기',
                  //   link: {
                  //     webUrl: 'https://developers.kakao.com/',
                  //     mobileWebUrl: 'https://developers.kakao.com/',
                  //   },
                  // },
                ],
              });
              setmodalVisibleShare(false);
            } catch (e) {
              console.error(e);
              console.error(e.message);
            }
          }}>
          <FastImage
            source={require('../../assets/img/sns_kakao.png')}
            style={feedVStyles.shareKakao}
          />
          <Text style={feedVStyles.shareText}>{t('common:shareKakao')}</Text>
        </TouchableOpacity>
      )}
      {/* <TouchableOpacity
        style={feedVStyles.shareBtn}
        onPress={async () => {
          try {
            const response = await KakaoShareLink.sendCommerce({
              content: {
                title: hotelDetail.hotel_name,
                imageUrl: hotelDetail.hotel_thumb,
                link: {
                  webUrl: "https://developers.kakao.com/",
                  mobileWebUrl: "https://developers.kakao.com/",
                },
                description: 'description',
              },
              commerce: {
                regularPrice: hotelDetail.hotel_day_amt,
                // discountPrice: 80000,
                // discountRate: 20,
              },
              buttons: [
                {
                  title: '앱에서 보기',
                  link: {
                    androidExecutionParams: [ { key: 'tab', value: 'HDetail' },
                    { key: 'hotel_id', value: hotelDetail.hotel_id },
                    { key: 'screen', value: 'Main' },
                    { key: 'routeFlag', value: 'false' },],
                    iosExecutionParams: [
                      { key: 'tab', value: 'HDetail' },
                      { key: 'hotel_id', value: hotelDetail.hotel_id },
                      { key: 'screen', value: 'Main' },
                      { key: 'routeFlag', value: 'false' },
                      // { key: 'key2', value: 'value2' },
                    ],
                  },
                },
                // {
                //   title: '웹에서 보기',
                //   link: {
                //     webUrl: 'https://developers.kakao.com/',
                //     mobileWebUrl: 'https://developers.kakao.com/',
                //   },
                // },
              ],
            });
            console.log(response);
            setmodalVisibleShare(false)
          } catch (e) {
            console.error(e);
            console.error(e.message);
          }
        }}>
        <FastImage
          source={require('../../assets/img/sns_kakao.png')}
          style={feedVStyles.shareKakao}
        />
        <Text style={feedVStyles.shareText}>{t('common:shareKakao')}</Text>
      </TouchableOpacity> */}
      <TouchableOpacity style={feedVStyles.shareBtn} onPress={copyToClipboard}>
        <View style={feedVStyles.shareLinkIcon}>
          <FastImage
            source={require('../../assets/img/icon_link.png')}
            style={feedVStyles.iconLink}
          />
        </View>
        <Text style={feedVStyles.shareText}>{t('common:copyUrl')}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Share;
