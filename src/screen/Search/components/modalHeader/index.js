import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {useTranslation} from 'react-i18next';
import AntDesign from 'react-native-vector-icons/AntDesign';

const ModalHeader = props => {
  const {t} = useTranslation();
  return (
    <View
      style={{
        width: '100%',
        borderWidth: 1,
        borderColor: '#A9A9A9',
        flexDirection: 'row',
        alignItems: 'center',
        borderTopStartRadius: 10,
        borderTopEndRadius: 10,
      }}>
      <TouchableOpacity
        style={{
          width: 40,
          height: 40,
          alignItems: 'center',
          justifyContent: 'center',
        }}
        onPress={() => props?.setModal(false)}>
        <AntDesign
          name={props?.title === t('common:filter') ? 'left' : 'close'}
          size={22}
          color={'#000'}
        />
      </TouchableOpacity>
      <View style={{width: '80%', alignItems: 'center'}}>
        <Text style={{color: '#000'}}>{props?.title}</Text>
      </View>
    </View>
  );
};

export default ModalHeader;
