import React, {useState} from 'react';
import {View, SafeAreaView, ScrollView, TouchableOpacity} from 'react-native';
import {useTranslation} from 'react-i18next';
import menuStyles from '../../assets/styles/menu';
import layoutStyles from '../../assets/styles/layout';
import myStyles from '../../assets/styles/mypage';

import Text from '../../components/Inc/TextComponent';
import MyHeader from './_header';
import FastImage from 'react-native-fast-image';

const MypageMenu = ({navigation}) => {
  const {t} = useTranslation();

  return (
    <SafeAreaView style={layoutStyles.container}>
      <MyHeader />
      {/* <MyTab /> */}
      <View style={[layoutStyles.tab]}>
        {/* tab selected : add 'layoutStyles.isSelected, layoutStyles.isSelectedTxt' */}
        <TouchableOpacity
          onPress={() => navigation.navigate('Mypage')}
          style={[layoutStyles.link]}>
          <Text style={[layoutStyles.linkTxt]}>{t('common:feed')}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => navigation.navigate('Follow')}
          style={[layoutStyles.link]}>
          <Text style={[layoutStyles.linkTxt]}>{t('common:waffler')}</Text>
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
          style={[layoutStyles.link, layoutStyles.isSelected]}>
          <Text style={[layoutStyles.linkTxt, layoutStyles.isSelectedTxt]}>
            {t('common:myPage')}
          </Text>
        </TouchableOpacity>
      </View>
      <ScrollView>
        <View style={[menuStyles.menu, myStyles.contWrap]}>
          <Text style={menuStyles.Tit}>{t('common:accountInformation')}</Text>
          <View style={menuStyles.menuBox}>
            <TouchableOpacity
              onPress={() => navigation.navigate('Profile')}
              style={[
                menuStyles.menuLink,
                menuStyles.depth1,
                menuStyles.first,
              ]}>
              <Text style={menuStyles.menuText}>
                {t('common:editMyInformation')}
              </Text>
              <FastImage
                source={require('../../assets/img/btn_arrow.png')}
                style={[menuStyles.iconArrowRight]}
              />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => navigation.navigate('Push')}
              style={[menuStyles.menuLink, menuStyles.depth1]}>
              <Text style={menuStyles.menuText}>
                {t('common:notificationHistory')}
              </Text>
              <FastImage
                source={require('../../assets/img/btn_arrow.png')}
                style={[menuStyles.iconArrowRight]}
              />
            </TouchableOpacity>
          </View>
          <Text style={menuStyles.Tit}>{t('common:myActivity')}</Text>
          <View style={menuStyles.menuBox}>
            <TouchableOpacity
              onPress={() => navigation.navigate('ReserveList')}
              style={[
                menuStyles.menuLink,
                menuStyles.depth1,
                menuStyles.first,
              ]}>
              <Text style={menuStyles.menuText}>
                {t('common:reservationDetail')}
              </Text>
              <FastImage
                source={require('../../assets/img/btn_arrow.png')}
                style={[menuStyles.iconArrowRight]}
              />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => navigation.navigate('LikeList')}
              style={[menuStyles.menuLink, menuStyles.depth1]}>
              <Text style={menuStyles.menuText}>{t('common:wishList')}</Text>
              <FastImage
                source={require('../../assets/img/btn_arrow.png')}
                style={[menuStyles.iconArrowRight]}
              />
            </TouchableOpacity>
          </View>
          <Text style={menuStyles.Tit}>{t('common:etc')}</Text>
          <View style={menuStyles.menuBox}>
            <TouchableOpacity
              onPress={() => navigation.navigate('Terms')}
              style={[menuStyles.menuLink, menuStyles.depth1]}>
              <Text style={menuStyles.menuText}>{t('common:termsOfUse')}</Text>
              <FastImage
                source={require('../../assets/img/btn_arrow.png')}
                style={[menuStyles.iconArrowRight]}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => navigation.navigate('Private')}
              style={[menuStyles.menuLink, menuStyles.depth1]}>
              <Text style={menuStyles.menuText}>
                {t('common:privacyPolicy')}
              </Text>
              <FastImage
                source={require('../../assets/img/btn_arrow.png')}
                style={[menuStyles.iconArrowRight]}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => navigation.navigate('Agree')}
              style={[menuStyles.menuLink, menuStyles.depth1]}>
              <Text style={menuStyles.menuText}>
                {t('common:openSourceLicense')}
              </Text>
              <FastImage
                source={require('../../assets/img/btn_arrow.png')}
                style={[menuStyles.iconArrowRight]}
              />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
export default MypageMenu;
