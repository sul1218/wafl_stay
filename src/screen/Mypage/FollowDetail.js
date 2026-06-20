import React, {useState} from 'react';
import {View, SafeAreaView, ScrollView, TouchableOpacity,StatusBar, Platform} from 'react-native';
import {useTranslation} from 'react-i18next';
import layoutStyles from '../../assets/styles/layout';
import menuStyles from '../../assets/styles/menu';
import buttonStyles from '../../assets/styles/button';
import myStyles from '../../assets/styles/mypage';
import Text from '../../components/Inc/TextComponent';
import Dropdown from '../../components/Inc/Dropdown';
import Header from '../../components/Inc/HeaderComponent';
import FullImg from '../../components/Inc/fullImgComponent';
import FeedItem from './_feed';
import EmptyComponent from '../../components/Inc/EmptyComponent';
import FastImage from 'react-native-fast-image';

const FollowDetail = ({navigation, route}) => {
  const [selected, setSelected] = useState({});
  const {t, i18n} = useTranslation();
  const data = [
    {label: t('common:recent'), value: '0'},
    {label: t('common:orderToWish'), value: '1'},
    {label: t('common:feedReservationOrder'), value: '2'},
  ];

  if(Platform.OS === 'android'){
    StatusBar.setBackgroundColor("#000");
    // StatusBar.setTranslucent(false);
    StatusBar.setBarStyle("light-content");
  }

  return (
    <SafeAreaView style={[layoutStyles.container, layoutStyles.containerBlack]}>
      <StatusBar translucent={false} backgroundColor={"#000"} barStyle={"light-content"}/>
      <View style={layoutStyles.container}>
        <Header title={t('common:myActivity')} headerStyle={myStyles.header} />
        <View style={myStyles.top}>
          <View style={[myStyles.profileBox]}>
            <FullImg
              style={menuStyles.profileImgArea}
              source={require('../../assets/img/img_profile2.png')}
            />
            <View style={myStyles.profileTxt}>
              <View style={layoutStyles.flexRowStart}>
                <Text
                  style={myStyles.profileName}
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  김와플님김와플님김와플님김와플님김와플님
                </Text>
                <View style={[myStyles.iconProfileGrade, myStyles.iconRed]}>
                  <Text style={myStyles.iconProfileGradeTxt}>S</Text>
                </View>
              </View>
            </View>
          </View>
        </View>
        <View style={[layoutStyles.tab]}>
          {/* tab selected : add 'layoutStyles.isSelected, layoutStyles.isSelectedTxt' */}
          <TouchableOpacity
            onPress={() => navigation.navigate('Mypage')}
            style={[layoutStyles.link]}>
            <Text style={[layoutStyles.linkTxt]}>{t('common:feed')}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate('Follow')}
            style={[layoutStyles.link, layoutStyles.isSelected]}>
            <Text style={[layoutStyles.linkTxt, layoutStyles.isSelectedTxt]}>
              {t('common:waffler')}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate('Score')}
            style={[layoutStyles.link]}>
            <Text style={[layoutStyles.linkTxt]}>
              {t('common:activityIndex')}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate('Wallet')}
            style={[layoutStyles.link]}>
            <Text style={[layoutStyles.linkTxt]}>{t('common:wallet')}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate('MyMenu')}
            style={[layoutStyles.link]}>
            <Text style={[layoutStyles.linkTxt]}>{t('common:myPage')}</Text>
          </TouchableOpacity>
        </View>
        <ScrollView>
          <View style={layoutStyles.pageBottom}>
            <View
              style={[layoutStyles.centerPadding, layoutStyles.detailWrapTop]}>
              <View
                style={[buttonStyles.dropdownWrap, buttonStyles.dropdownFull]}>
                <Dropdown
                  label={t('common:recent')}
                  data={data}
                  onSelect={setSelected}
                />
              </View>
            </View>
            {/* data list */}
            <View style={[layoutStyles.centerPadding, myStyles.feedWrap]}>
              <FeedItem height={240} line={2} />
              <FeedItem height={240} line={2} />
              <FeedItem height={240} line={2} />
              <FeedItem height={240} line={2} />
            </View>
            {/* no data */}
            {/* <EmptyComponent>{t('common:noFeed')}</EmptyComponent> */}
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};
export default FollowDetail;
