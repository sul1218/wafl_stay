import {View, Text, FlatList} from 'react-native';
import React from 'react';
import ModalHeader from '../../../../Search/components/modalHeader';
import {useTranslation} from 'react-i18next';

const HygieneAndSafety = ({setModalVisible, data}) => {
  const {t} = useTranslation();
  const renderItem = ({item}) => {
    return (
      <View
        style={{
          marginTop: 15,
          paddingBottom: 10,
          borderBottomWidth: 1,
          borderColor: '#D3D3D3',
        }}>
        <Text>{item?.name}</Text>
      </View>
    );
  };
  return (
    <View style={{flex: 1, backgroundColor: '#fff'}}>
      <ModalHeader
        title={t('common:hygieneSafetyMeasures')}
        setModal={setModalVisible}
      />
      <View style={{width: '90%', alignSelf: 'center'}}>
        <FlatList
          data={data}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </View>
  );
};

export default HygieneAndSafety;
