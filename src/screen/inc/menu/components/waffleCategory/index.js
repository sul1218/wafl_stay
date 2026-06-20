import React from 'react';
import {View, Text, TouchableOpacity, FlatList} from 'react-native';
import {useTranslation} from 'react-i18next';
import menuStyles from '../../../../../assets/styles/menu'; //css
import {WaffleCategoryItems} from '../../utils';
import {useNavigation} from '@react-navigation/native';
import FastImage from 'react-native-fast-image';

const WaffleCategory = () => {
  const {t, i18n} = useTranslation();
  const navigation = useNavigation();
  const renderItem = ({item, index}) => {
    return (
      <TouchableOpacity
        style={menuStyles.cateLink}
        onPress={() => (item?.nav ? navigation.navigate(item?.nav) : null)}>
        <FastImage source={item?.img} 
        style={menuStyles.cateImg}
        
        />
        <Text style={menuStyles.cateText}>{item?.title}</Text>
      </TouchableOpacity>
    );
  };
  return (
    <View style={menuStyles.cate}>
      <Text style={menuStyles.Tit}>
        {t('common:waffle')} {t('common:category')}
      </Text>
      <View style={menuStyles.cateWrap}>
        <FlatList
          numColumns={4}
          data={WaffleCategoryItems(t)}
          renderItem={renderItem}
        />
      </View>
    </View>
  );
};

export default WaffleCategory;
