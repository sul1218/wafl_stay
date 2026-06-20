import React from 'react';
import { Linking, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { sha256, sha256Bytes } from 'react-native-sha256';
import { useTranslation } from 'react-i18next';
import { boolean } from 'yup';

const LinkMove = props => {
  const navigation = useNavigation();
  const { t } = useTranslation();
  React.useEffect(() => {
    //When the app is launched for the first time as a deep link, when the app is not open
    Linking.getInitialURL().then(url => deepLink(url));

    //IOS : When the app is launched for the first time by deep linking, when the app is not open && when the app is running
    //ANDROID : when the app is running
    const subscription = Linking.addEventListener('url', addListenerLink);

    return () => subscription.remove();
  }, []);

  const deepLink = url => {
    if (url.includes('waflrn://')) {
      const newArr = url.split('waflrn://');
      const dataArr = newArr[1].split('/');
      const param = dataArr[2] ? dataArr[2] : ``;
      moveLinkFeedVedio(dataArr[0], dataArr[1], param);
    } else {
      const newArr = url.split('kakaolink?');
      const newArr2 = newArr[1].split('&');
      // let moveArr = [];
      // let tab, screen, routeFlag, hotel_id = [];
      if (url.includes('FeedVideo')) {
        let tab, screen, feedId, hotelId = [];
        newArr2.forEach(data => {
          if (data.includes('tab')) {
            tab = data.split('=');
          } else if (data.includes('feedId')) {
            feedId = data.split('=');
          } else if (data.includes('hotelId')) {
            hotelId = data.split('=');
          }
        });

        navigation.navigate(tab[1], {
          feedId: feedId[1],
          hotelId: hotelId[1],
          screen: 'Main'
        });
      } else {
        let tab, screen, routeFlag, hotel_id = [];
        newArr2.forEach(data => {
          if (data.includes('tab')) {
            tab = data.split('=');
          } else if (data.includes('screen')) {
            screen = data.split('=');
          } else if (data.includes('routeFlag')) {
            routeFlag = data.split('=');
          } else if (data.includes('hotel_id')) {
            hotel_id = data.split('=');
          }
        });
        navigation.navigate(tab[1], {
          hotel_id: hotel_id[1],
          screen: screen[1],
          routeFlag: boolean(routeFlag[1]),
        });
      }

    }
  };

  const addListenerLink = ({ url }) => {
    if (url.includes('waflrn://')) {
      const newArr = url.split('waflrn://');
      const dataArr = newArr[1].split('/');
      const param = dataArr[2] ? dataArr[2] : ``;
      moveLinkFeedVedio(dataArr[0], dataArr[1], param);
    } else {
      const newArr = url.split('kakaolink?');
      const newArr2 = newArr[1].split('&');
      let moveArr = [];
      // let tab, screen, feedId, hotelId = [];

      if (url.includes('FeedVideo')) {
        let tab, screen, feedId, hotelId = [];
        newArr2.forEach(data => {
          if (data.includes('tab')) {
            tab = data.split('=');
          } else if (data.includes('feedId')) {
            feedId = data.split('=');
          } else if (data.includes('hotelId')) {
            hotelId = data.split('=');
          }
        });

        navigation.navigate(tab[1], {
          feedId: feedId[1],
          hotelId: hotelId[1],
          screen: 'Main'
        });
      } else {
        let tab, screen, routeFlag, hotel_id = [];
        newArr2.forEach(data => {
          if (data.includes('tab')) {
            tab = data.split('=');
          } else if (data.includes('screen')) {
            screen = data.split('=');
          } else if (data.includes('routeFlag')) {
            routeFlag = data.split('=');
          } else if (data.includes('hotel_id')) {
            hotel_id = data.split('=');
          }
        });

        navigation.navigate(tab[1], {
          hotel_id: hotel_id[1],
          screen: screen[1],
          routeFlag: boolean(routeFlag[1]),
        });
      }

    }
  };

  const moveLinkFeedVedio = (view, param1, param2) => {
    if (view === 'FeedVideo') {
      // navigation.navigate('Tab2', {
      //   screen: view,
      //   params: {
      //     feedId: Number(param1),
      //     //screen: ''
      //   },
      // });
      navigation.navigate(view, {
        feedId: param1,
        hotelId: param2,
        screen: 'Main'
      });
    }else if (view === 'HDetail') {
      navigation.navigate(view, {
        hotel_id: param1,
        screen: param2,
        routeFlag: false,
      });

    } else {
      sha256(`${param1}wafle`).then(hash => {
        if (hash === param2) {
          navigation.navigate('Tab3', {
            screen: view,
            params: {
              resv_seq: Number(param1),
            },
          });
        } else {
          Alert.alert(t('common:deepLinkFail'));
        }
      });
    }
  };
};

export default LinkMove;
