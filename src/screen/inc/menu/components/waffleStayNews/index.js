import React from 'react';
import {View, Text, TouchableOpacity, FlatList} from 'react-native';
import {newsObject} from '../../utils';
import {useTranslation} from 'react-i18next';
import menuStyles from '../../../../../assets/styles/menu'; //css
import {useNavigation} from '@react-navigation/native';

const WaffleStayNews = () => {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const renderItem = ({item, index}) => {
    return (
      <TouchableOpacity
        onPress={() => navigation.navigate('MagazineList', {label: item?.nav})}
        style={[menuStyles.menuLink, {borderTopWidth: index === 0 ? 0 : 0.5}]}>
        <Text style={menuStyles.menuText}>{item?.title}</Text>
      </TouchableOpacity>
    );
  };
  return (
    <View>
      <Text style={menuStyles.Tit}>{t('common:waffleStayNews')}</Text>
      <View style={menuStyles.menuBox}>
        <FlatList data={newsObject(t)} renderItem={renderItem} />
      </View>
    </View>
  );
};

export default WaffleStayNews;
