import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {useTranslation} from 'react-i18next';
import AntDesign from 'react-native-vector-icons/AntDesign';

const ModalComponentsHeader = props => {
  const {t} = useTranslation();
  return (
    <View
      style={{
        width: '100%',
        borderColor: '#A9A9A9',
        flexDirection: 'row',
        alignItems: 'center',
        borderTopStartRadius: 10,
        borderTopEndRadius: 10,
      }}>
      <View style={{width: '80%', alignItems: 'center'}}>
        <Text style={{color: '#000', fontSize: 16}}>{props?.title}</Text>
      </View>
      <View style={{width: '20%', alignItems: 'center'}}>
        <TouchableOpacity
          style={{
            width: 40,
            height: 40,
            alignItems: 'flex-end',
            justifyContent: 'center',
          }}
          onPress={() => props?.setModal(false)}>
          <AntDesign
            name={props?.title === t('common:filter') ? 'left' : 'close'}
            size={22}
            color={'#000'}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ModalComponentsHeader;
