import React, {useState} from 'react';
import {
  View,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  StatusBar,
  Platform,
} from 'react-native';
import layoutStyles from '../../assets/styles/layout';
import formStyles from '../../assets/styles/form';
import buttonStyles from '../../assets/styles/button';
import searchStyles from '../../assets/styles/search';
import Text from '../../components/Inc/TextComponent';
import Header from '../../components/Inc/HeaderComponent';
import ButtonComponent from '../../components/Inc/ButtonComponent';
import {useTranslation} from 'react-i18next';
// 호텔검색
const SelectDate = ({navigation}) => {
  const {t} = useTranslation();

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
        <Header title={t('common:searchRoom')} />
        <ScrollView>
          <View
            style={[
              layoutStyles.centerPadding,
              searchStyles.pageBottom,
              layoutStyles.flex1,
            ]}>
            <View style={formStyles.inputBox}>
              <Text style={formStyles.comTextLabel}>
                {t('common:checkInOut')}
              </Text>
              <View style={[buttonStyles.wrap]}>
                <ButtonComponent
                  onPress={() => navigation.navigate('Date')}
                  style={[
                    buttonStyles.bgGray,
                    buttonStyles.btnDatePick,
                    buttonStyles.flex1,
                  ]}
                  afterIcon={require('../../assets/img/icon_calendar.png')}
                  afterIconType={buttonStyles.btnDatePickIcon}>
                  <Text style={buttonStyles.txt}>{t('common:checkIn')}</Text>
                </ButtonComponent>
                <Text style={buttonStyles.ico}>~</Text>
                <ButtonComponent
                  onPress={() => navigation.navigate('Date')}
                  style={[
                    buttonStyles.bgGray,
                    buttonStyles.btnDatePick,
                    buttonStyles.flex1,
                  ]}
                  afterIcon={require('../../assets/img/icon_calendar.png')}
                  afterIconType={buttonStyles.btnDatePickIcon}>
                  <Text style={buttonStyles.txt}>{t('common:checkOut')}</Text>
                </ButtonComponent>
              </View>
            </View>
            <View style={formStyles.inputBox}>
              <Text style={formStyles.comTextLabel}>
                {t('common:roomAndPeople')}
              </Text>
              <TouchableOpacity
                onPress={() => navigation.navigate('Room')}
                style={[
                  buttonStyles.bgGray,
                  buttonStyles.btnDatePick,
                  {width: '100%'},
                ]}>
                <Text style={buttonStyles.txt}>
                  {t('common:selectRoomandPeople')}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
        <ButtonComponent
          style={[buttonStyles.bgBlue, buttonStyles.btnBdrNone]}
          onPress={() => navigation.navigate('HDetail')}>
          <Text style={[buttonStyles.fontWhite]}>{t('common:apply')}</Text>
        </ButtonComponent>
      </View>
    </SafeAreaView>
  );
};

export default SelectDate;
