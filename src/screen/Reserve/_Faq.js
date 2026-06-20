import React from 'react';
import {View, FlatList} from 'react-native';

import Text from '../../components/Inc/TextComponent';

import reserveDtStyles from '../../assets/styles/reserveDetail'; //reserve style
import ModalHeader from '../Search/components/modalHeader';
import {useTranslation} from 'react-i18next';
import {useWindowDimensions} from 'react-native';
import RenderHtml from 'react-native-render-html';

export default function Faq({info, setModalVisible}) {
  const {t} = useTranslation();
  const {width} = useWindowDimensions();

  const renderItem = ({item, index}) => {
    return (
      <View style={{paddingRight: 20}}>
        <Text
          style={[
            reserveDtStyles.infoTit,
            {
              marginTop: index === 0 ? 0 : 15,
            },
          ]}>
          {item?.title}
        </Text>

        <RenderHtml contentWidth={width} source={{html: item.html}} />
      </View>
    );
  };
  return (
    <View style={{flex: 1, backgroundColor: '#fff'}}>
      <ModalHeader title={t('common:information')} setModal={setModalVisible} />

      <View style={{width: '90%', alignSelf: 'center', marginTop: 15}}>
        <FlatList data={info?.add_info} renderItem={renderItem} />
      </View>
    </View>
  );
}
