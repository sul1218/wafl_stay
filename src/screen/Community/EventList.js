import React, {useState} from 'react';
import {useTranslation} from 'react-i18next';
import {View, SafeAreaView, ScrollView, TouchableOpacity,StatusBar, Platform} from 'react-native';
import layoutStyles from '../../assets/styles/layout';
import buttonStyles from '../../assets/styles/button';
import communityStyles from '../../assets/styles/community';
import Text from '../../components/Inc/TextComponent';
import Header from '../../components/Inc/HeaderComponent';
import Dropdown from '../../components/Inc/Dropdown';
import FullImg from '../../components/Inc/fullImgComponent'; //thumnail

const EventList = ({navigation, route}) => {
  const {t, i18n} = useTranslation();
  const [selected, setSelected] = useState({});
  const data = [
    {label: t('common:event'), value: '0'},
    {label: t('common:notice'), value: '1'},
    {label: t('common:magazine'), value: '3'},
    {label: t('common:special'), value: '4'},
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
        <Header title={t('common:waffleStayNews')} />
        <ScrollView>
          <View style={layoutStyles.pageBottom}>
            <View style={[layoutStyles.paddingWrap]}>
              <View
                style={[buttonStyles.dropdownWrap, buttonStyles.dropdownFull]}>
                <Dropdown
                  label={t('common:event')}
                  data={data}
                  onSelect={setSelected}
                />
              </View>
            </View>
            <View style={[layoutStyles.tab, communityStyles.tab]}>
              {/* tab selected : add 'layoutStyles.isSelected, layoutStyles.isSelectedTxt' */}
              <TouchableOpacity
                style={[layoutStyles.link, layoutStyles.isSelected]}>
                <Text style={[layoutStyles.linkTxt, layoutStyles.isSelectedTxt]}>
                  {t('common:ongoingEvent')}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity style={[layoutStyles.link]}>
                <Text style={[layoutStyles.linkTxt]}>
                  {t('common:endedEvent')}
                </Text>
              </TouchableOpacity>
            </View>
            {/* data list */}
            <View style={[layoutStyles.centerPadding]}>
              <View style={layoutStyles.boardTop24}>
                <View style={communityStyles.item}>
                  <TouchableOpacity
                    onPress={() => navigation.navigate('Event1')}>
                    <View style={communityStyles.imgWrap}>
                      <FullImg
                        style={communityStyles.imgEventBanner}
                        source={require('../../assets/img/img_event_banner.png')}
                      />
                      <View
                        style={[layoutStyles.bgFinish, communityStyles.bgFinish]}>
                        <Text style={communityStyles.bgFinishTxt}>
                          {t('common:end')}
                        </Text>
                      </View>
                    </View>
                    <View style={communityStyles.textWrap}>
                      <Text style={communityStyles.title}>
                        빈원더스 3개 지점, 빈펄 사파리 추가 12% 할인코드 +
                        카카오페이머니 결제 혜택까지빈원더스 3개 지점, 빈펄 사파리
                        추가 12% 할인코드 + 카카오페이머니 결제 혜택까지
                      </Text>
                      <Text style={communityStyles.date}>
                        2023.03.01~2023.05.01
                      </Text>
                    </View>
                  </TouchableOpacity>
                </View>
                <View style={communityStyles.item}>
                  <TouchableOpacity
                    onPress={() => navigation.navigate('Event2')}>
                    <View style={communityStyles.imgWrap}>
                      <FullImg
                        style={communityStyles.imgEventBanner}
                        source={require('../../assets/img/img_event_banner.png')}
                      />
                    </View>
                    <View style={communityStyles.textWrap}>
                      <Text style={communityStyles.title}>
                        빈원더스 3개 지점, 빈펄 사파리 추가 12% 할인코드 +
                        카카오페이머니 결제 혜택까지
                      </Text>
                      <Text style={communityStyles.date}>
                        2023.03.01~2023.05.01
                      </Text>
                    </View>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};
export default EventList;
