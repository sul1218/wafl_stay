import React from 'react';
import {View, Text, FlatList, Dimensions, StyleSheet} from 'react-native';
import ModalHeader from '../../../../Search/components/modalHeader';
import reserveStyles from '../../../../../assets/styles/reserve';
import {useTranslation} from 'react-i18next';

const screenWidth = Dimensions.get('window').width;

const AllAmenities = ({setModalVisible, data}) => {
  const {t} = useTranslation();
  const renderItem = ({item}) => {
    return (
      <View style={styles.icons}>
        {item?.icon}
        <Text style={styles.iconsTitle}>{item?.title_en}</Text>
      </View>
    );
  };
  const renderAmenities = ({item}) => {
    return (
      <View>
        <View
          style={[
            reserveStyles.itemWrap,
            {alignItems: 'center', marginTop: 15},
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
    <View style={styles.container}>
      <ModalHeader
        title={t('common:allAmenities')}
        setModal={setModalVisible}
      />
      <View style={styles.popularAmenities}>
        <Text style={[styles.headingText, {marginBottom: 10}]}>
          {t('common:popularAmenities')}
        </Text>
        <FlatList data={data} numColumns={2} renderItem={renderItem} />
      </View>
      <View style={styles.onSiteAmenities}>
        <Text style={styles.headingText}>{t('common:onSiteAmenities')}</Text>
        <FlatList
          data={data}
          renderItem={renderAmenities}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </View>
  );
};

export default AllAmenities;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingBottom: 260,
  },
  headingText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  popularAmenities: {
    width: '90%',
    marginTop: 20,
    borderBottomWidth: 1,
    paddingBottom: 20,
    borderColor: '#D3D3D3',
  },
  onSiteAmenities: {width: '90%', marginTop: 20},
  icons: {
    width: (screenWidth / 100) * 45,
    flexDirection: 'row',
    marginBottom: 5,
  },
  iconsTitle: {
    marginLeft: 5,
    flexWrap: 'wrap',
    width: (screenWidth / 100) * 40,
  },
});
