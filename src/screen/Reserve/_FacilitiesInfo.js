import React from 'react';
import {FlatList, View} from 'react-native';
import reserveStyles from '../../assets/styles/reserve';
import Text from '../../components/Inc/TextComponent';
import {useTranslation} from 'react-i18next';
import {Icons} from '../../config/constants/utilities';
import {createGrouping} from '../../utils/functions';
import ModalHeader from '../Search/components/modalHeader';

export const FacilitiesInfo = ({facility, setModalVisible}) => {
  const {t} = useTranslation();

  const renderItem = ({item}) => {
    return (
      <View>
        <View
          style={[
            reserveStyles.itemWrap,
            {alignItems: 'center', marginTop: 10},
          ]}>
          {item?.icon}
          <Text style={reserveStyles.contTxtBold}>{item?.title_en}</Text>
        </View>
        {item?.groups.map(subItem => {
          return (
            <Text style={[reserveStyles.contTxt, reserveStyles.marginLeft]}>
              {subItem?.name}
            </Text>
          );
        })}
      </View>
    );
  };
  return (
    <View style={{flex: 1, backgroundColor: '#fff', paddingBottom: 50}}>
      <ModalHeader
        title={t('common:roomFacilities')}
        setModal={setModalVisible}
      />
      <View style={{width: '90%', alignSelf: 'center', marginTop: 15}}>
        <FlatList
          data={createGrouping(facility?.rooms_facilities, Icons(t))}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </View>
  );
};
