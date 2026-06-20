import React, {useState} from 'react';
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
import buttonStyles from '../../assets/styles/button';
import communityStyles from '../../assets/styles/community';
import reserveDtStyles from '../../assets/styles/reserveDetail'; //reserve style
import Text from '../../components/Inc/TextComponent';
import Header from '../../components/Inc/HeaderComponent';
import Dropdown from '../../components/Inc/Dropdown';
import FastImage from 'react-native-fast-image';

const SpecialPriceList = ({navigation, route}) => {
  const {t, i18n} = useTranslation();
  const [selected, setSelected] = useState({});
  const data = [
    {label: t('common:event'), value: '0'},
    {label: t('common:notice'), value: '1'},
    {label: t('common:magazine'), value: '3'},
    {label: t('common:special'), value: '4'},
  ];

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
        <Header title={t('common:waffleStayNews')} />
        <ScrollView>
          <View style={layoutStyles.pageBottom}>
            <View style={[layoutStyles.paddingWrap]}>
              <View
                style={[buttonStyles.dropdownWrap, buttonStyles.dropdownFull]}>
                <Dropdown
                  label={t('common:special')}
                  data={data}
                  onSelect={setSelected}
                />
              </View>
            </View>
            <View style={layoutStyles.tab}>
              {/* tab selected : add 'layoutStyles.isSelected, layoutStyles.isSelectedTxt' */}
              <TouchableOpacity style={[layoutStyles.link]}>
                <Text style={[layoutStyles.linkTxt]}>{t('common:sale')}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[layoutStyles.link, layoutStyles.isSelected]}>
                <Text
                  style={[layoutStyles.linkTxt, layoutStyles.isSelectedTxt]}>
                  {t('common:salesEnd')}
                </Text>
              </TouchableOpacity>
            </View>
            {/* data list */}
            <View style={[layoutStyles.centerPadding]}>
              <View style={layoutStyles.boardTop24}>
                <View style={[communityStyles.item]}>
                  <TouchableOpacity
                    onPress={() => navigation.navigate('SpecialPriceDetail')}>
                    <View style={layoutStyles.flexRowStart}>
                      <View style={communityStyles.imgBox}>
                        <FastImage
                          source={require('../../assets/img/img_special_banner.png')}
                          style={communityStyles.infoThumbnail}
                        />
                        <View
                          style={[
                            layoutStyles.bgFinish,
                            communityStyles.bgFinish,
                          ]}>
                          <Text style={communityStyles.bgFinishTxt}>
                            {t('common:end')}
                          </Text>
                        </View>
                      </View>
                      <View style={communityStyles.itemBox}>
                        <Text
                          style={[
                            communityStyles.title,
                            communityStyles.itemTit,
                          ]}>
                          3월 기획전 프리미엄 패키지
                        </Text>
                        <Text style={communityStyles.date}>
                          2023.03.01 ~ 2023.05.01
                        </Text>
                        <Text style={communityStyles.txt}>
                          제주도의 넓은 평원에서 라운딩을 즐겨보세요.
                        </Text>
                        <Text style={communityStyles.price}>400,000원</Text>
                      </View>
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
export default SpecialPriceList;
