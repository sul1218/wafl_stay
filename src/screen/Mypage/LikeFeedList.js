import React from 'react';
import {
  View,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Platform,
} from 'react-native';
import {useTranslation} from 'react-i18next';
import layoutStyles from '../../assets/styles/layout';
import textStyles from '../../assets/styles/text';
import communityStyles from '../../assets/styles/community';
import myStyles from '../../assets/styles/mypage';
import Header from '../../components/Inc/HeaderComponent';
import Text from '../../components/Inc/TextComponent';
import FeedItem from '../Feed/_feedList';

const LikeFeedList = ({navigation, route}) => {
  const {t, i18n} = useTranslation();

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
        <Header title={t('common:wishList')} />
        <ScrollView>
          <View style={layoutStyles.pageBottom}>
            <View style={[layoutStyles.tab, communityStyles.tab]}>
              {/* tab selected : add 'layoutStyles.isSelected, layoutStyles.isSelectedTxt' */}
              <TouchableOpacity
                onPress={() => navigation.navigate('LikeList')}
                style={[layoutStyles.link]}>
                <Text style={[layoutStyles.linkTxt]}>
                  {t('common:hotelWishList')}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => navigation.navigate('LikeFeedList')}
                style={[layoutStyles.link, layoutStyles.isSelected]}>
                <Text
                  style={[layoutStyles.linkTxt, layoutStyles.isSelectedTxt]}>
                  {t('common:feedLikeList')}
                </Text>
              </TouchableOpacity>
            </View>
            <View style={[layoutStyles.paddingWrap]}>
              <Text style={[myStyles.walletTxt2, textStyles.bold]}>
                {t('common:total')}{' '}
                <Text style={[textStyles.blueBold]}>
                  3 {t('common:totalCases')}
                </Text>
              </Text>
              <View style={myStyles.feedWrap}>
                <FeedItem height={240} line={2} />
                <FeedItem height={240} line={2} />
                <FeedItem height={240} line={2} />
                <FeedItem height={240} line={2} />
                <FeedItem height={240} line={2} />
                <FeedItem height={240} line={2} />
              </View>
            </View>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};
export default LikeFeedList;
