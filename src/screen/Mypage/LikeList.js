import React, {useState} from 'react';
import {View, SafeAreaView, StatusBar, Platform} from 'react-native';
import {useTranslation} from 'react-i18next';
import layoutStyles from '../../assets/styles/layout';
import reserveStyles from '../../assets/styles/reserve';

import Header from '../../components/Inc/HeaderComponent';

import SubTabs from '../../components/Inc/subTabs';
import {tabsForWishList} from './utils';
import HotelWishList from './components/hotelWishList';
import FeedLikeList from './components/feedLikeList';

const LikeList = ({navigation, route}) => {
  const {t} = useTranslation();
  const [selectedTab, setSelectedTab] = useState(t('common:hotelWishList'));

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
      <View style={[layoutStyles.container, reserveStyles.pageBottom]}>
        <Header title={t('common:wishList')} />
        <SubTabs
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
          tab={tabsForWishList(t)}
        />

        {selectedTab === t('common:hotelWishList') ? (
          <HotelWishList />
        ) : selectedTab === t('common:feedLikeList') ? (
          <FeedLikeList />
        ) : null}
      </View>
    </SafeAreaView>
  );
};
export default LikeList;
