import React, {useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {
  View,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Platform,
} from 'react-native';
import layoutStyles from '../../assets/styles/layout';
import buttonStyles from '../../assets/styles/button';
import Text from '../../components/Inc/TextComponent';
import Header from '../../components/Inc/HeaderComponent';
import Dropdown from '../../components/Inc/Dropdown';
import FullImg from '../../components/Inc/fullImgComponent'; //thumnail
import Magazine from './components/magazine';
import SpecialExhibition from './components/specialExhibition';
import Events from './components/events';

const MagazineList = ({navigation, route}) => {
  const {t, i18n} = useTranslation();
  const [selected, setSelected] = useState({
    label: t('common:event'),
    value: '1',
  });
  const data = [
    {label: t('common:event'), value: '0'},
    {label: t('common:notice'), value: '1'},
    {label: t('common:magazine'), value: '3'},
    {label: t('common:special'), value: '4'},
  ];

  useEffect(() => {
    setSelected(route?.params);
  }, [route?.params]);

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
                  label={selected?.label}
                  data={data}
                  onSelect={setSelected}
                />
              </View>
            </View>
            {/* data list */}
            {selected?.label === t('common:magazine') ? (
              <Magazine />
            ) : selected?.label === t('common:special') ? (
              <SpecialExhibition />
            ) : selected?.label === t('common:event') ? (
              <Events />
            ) : null}
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};
export default MagazineList;
