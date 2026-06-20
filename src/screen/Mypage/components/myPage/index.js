import React from 'react';
import {View, Text, TouchableOpacity, FlatList} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import menuStyles from '../../../../assets/styles/menu';
import myStyles from '../../../../assets/styles/mypage';
import {activityData} from '../../utils';
import FastImage from 'react-native-fast-image';

const MyPage = () => {
  const navigation = useNavigation();
  const {t} = useTranslation();
  const renderItem = ({item}) => {
    return (
      <View>
        <Text style={menuStyles.Tit}>{item?.heading}</Text>
        <View style={menuStyles.menuBox}>
          {item?.subItem?.map((item, index) => {
            return (
              <TouchableOpacity
                onPress={() => navigation.navigate(item?.nav)}
                style={[
                  menuStyles.menuLink,
                  menuStyles.depth1,
                  index === 0 ? menuStyles.first : null,
                ]}>
                <Text style={menuStyles.menuText}>{item?.title}</Text>
                <FastImage
                  source={require('../../../../assets/img/btn_arrow.png')}
                  style={[menuStyles.iconArrowRight]}
                />
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    );
  };
  return (
    <View style={[menuStyles.menu, myStyles.contWrap]}>
      <FlatList
        data={activityData(t)}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        ListFooterComponent={<View style={{height: 220, width: '100%'}}></View>}
      />
    </View>
  );
};

export default MyPage;
