import React from 'react';
import {View, SafeAreaView, ScrollView, TouchableOpacity,StatusBar, Platform} from 'react-native';
import {useTranslation} from 'react-i18next';

import layoutStyles from '../../assets/styles/layout';
import communityStyles from '../../assets/styles/community';

import Header from '../../components/Inc/HeaderComponent'; //hearder
import Text from '../../components/Inc/TextComponent'; //font
import EmptyComponent from '../../components/Inc/EmptyComponent';
import FastImage from 'react-native-fast-image';

const GolfList = ({navigation, route}) => {
  const {t, i18n} = useTranslation();
  if(Platform.OS === 'android'){
    StatusBar.setBackgroundColor("#000");
    // StatusBar.setTranslucent(false);
    StatusBar.setBarStyle("light-content");
  }
  return (
    <SafeAreaView style={[layoutStyles.container, layoutStyles.containerBlack]}>
      <StatusBar translucent={false} backgroundColor={"#000"} barStyle={"light-content"}/>
      <View style={layoutStyles.container}>
        <Header title={t('common:golfTrip')} />
        <ScrollView>
          <View style={layoutStyles.tab}>
            {/* tab selected : add 'layoutStyles.isSelected, layoutStyles.isSelectedTxt' */}
            <TouchableOpacity style={[layoutStyles.link, layoutStyles.isSelected]}>
              <Text style={[layoutStyles.linkTxt, layoutStyles.isSelectedTxt]}>{t('common:sale')}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[layoutStyles.link]}>
              <Text style={[layoutStyles.linkTxt]}>
                {t('common:salesEnd')}
              </Text>
            </TouchableOpacity>
          </View>
          {/* data list */}
          <View style={[layoutStyles.centerPadding]}>
            <View style={communityStyles.listWrap}>
              {/*item start*/}
              <View style={[communityStyles.item]}>
                <TouchableOpacity
                  onPress={() => navigation.navigate('GolfDetail')}>
                  <View
                    style={[communityStyles.itemWrap, communityStyles.flexStart]}>
                    <View style={communityStyles.imgBox}>
                      <FastImage
                        source={require('../../assets/img/img_special_banner.png')}
                        style={communityStyles.infoThumbnail}
                      />
                      <View
                        style={[layoutStyles.bgFinish, communityStyles.bgFinish]}>
                        <Text style={communityStyles.bgFinishTxt}>
                          {t('common:end')}
                        </Text>
                      </View>
                    </View>
                    <View style={communityStyles.itemBox}>
                      <Text
                        style={[communityStyles.title, communityStyles.itemTit]}
                        numberOfLines={2}
                        ellipsizeMode="tail">
                        롯데스카이힐 부여cc 1박2일 골프패키지롯데스카이힐 부여cc
                        1박2일 골프패키지
                      </Text>
                      <Text style={communityStyles.date}>
                        2023.03.01 ~ 2023.05.01
                      </Text>
                      <Text
                        style={communityStyles.txt}
                        numberOfLines={2}
                        ellipsizeMode="tail">
                        제주도의 넓은 평원에서 라운딩을 즐겨보세요.
                      </Text>
                      <Text style={communityStyles.price}>
                        626,970{t('common:currency')}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              </View>
              {/*item end*/}
              {/* <View style={[communityStyles.item]}>
                <TouchableOpacity
                  onPress={() => navigation.navigate('GolfDetail')}>
                  <View
                    style={[communityStyles.itemWrap, communityStyles.flexStart]}>
                    <View style={communityStyles.imgBox}>
                      <FastImage
                        source={require('../../assets/img/img_special_banner.png')}
                        style={communityStyles.infoThumbnail}
                      />
                    </View>
                    <View style={communityStyles.itemBox}>
                      <Text
                        style={[communityStyles.title, communityStyles.itemTit]}
                        numberOfLines={2}
                        ellipsizeMode="tail">
                        롯데스카이힐 부여cc 1박2일 골프패키지롯데스카이힐 부여cc
                        1박2일 골프패키지
                      </Text>
                      <Text style={communityStyles.date}>
                        2023.03.01 ~ 2023.05.01
                      </Text>
                      <Text
                        style={communityStyles.txt}
                        numberOfLines={2}
                        ellipsizeMode="tail">
                        제주도의 넓은 평원에서 라운딩을 즐겨보세요.
                      </Text>
                      <Text style={communityStyles.price}>
                        626,970{t('common:currency')}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              </View> */}
              <EmptyComponent>{t('common:onReady')}</EmptyComponent>
            </View>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default GolfList;
