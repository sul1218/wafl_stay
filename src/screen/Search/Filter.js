import React, {useEffect, useState} from 'react';
import {View, Text, TouchableOpacity, FlatList, Platform} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {hotelSearchCreators} from './redux/hotelSearch.action';
import {useTranslation} from 'react-i18next';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {handleSelectedFilter} from './utils';
import {styles} from '../../assets/styles/filter.styles';
import layoutStyles from '../../assets/styles/layout';
import buttonStyles from '../../assets/styles/button';
import searchStyles from '../../assets/styles/search';
import ModalHeader from './components/modalHeader';
import HotelSearchFiltersLoader from '../../components/skeltonLoaders/hotelSearchFiltersLoader';

function Filter(props) {
  const dispatch = useDispatch();
  const {t, i18n} = useTranslation();
  const selectedLanguageCode = i18n.language;
  const {searchFilters} = useSelector(state => state?.hotelsList);
  const {hotelSearchFiltersLoading} = useSelector(
    state => state?.loadingStates,
  );
  const [toggles, setToggles] = useState([]);

  const check = value => {
    return props?.selectedFilter?.some(obj => obj?.sub_Id === value);
  };

  const checkForMainIdWithValue전체 = (dataArray, id, val) => {
    // Find the first object with the given main_id and val = '전체'
    const foundObject = dataArray.find(
      item => item.main_id === id && item.val === '전체' && val !== '전체',
    );

    const foundObj = dataArray.find(
      item => item.main_id === id && item.val === 'ALL' && val !== 'ALL',
    );

    // Return true if a matching object is found, otherwise return false
    return !!foundObject || !!foundObj;
  };

  const renderItem = ({item}) => {
    console.log('item :', item);
    return (
      <View>
        <View style={searchStyles.titleWrap}>
          <Text style={searchStyles.title}>{item?.title}</Text>
        </View>
        <View style={layoutStyles.filtersContainer}>
          {item?.data?.map(ent => {
            return (
              <TouchableOpacity
                disabled={
                  checkForMainIdWithValue전체(
                    props?.selectedFilter,
                    item?.id,
                    ent?.value,
                  )
                    ? true
                    : false
                }
                onPress={() => {
                  handleSelectedFilter(
                    ent?.id,
                    item?.id,
                    props?.selectedFilter,
                    props?.setSelectedFilter,
                    item?.data_type,
                    ent?.value,
                  );
                }}
                style={[
                  searchStyles.btnOption,
                  {
                    alignItems: 'center',
                    backgroundColor: checkForMainIdWithValue전체(
                      props?.selectedFilter,
                      item?.id,
                      ent?.value,
                    )
                      ? '#eee'
                      : check(item?.id + ent?.id)
                      ? 'blue'
                      : '#fff',
                    borderColor: checkForMainIdWithValue전체(
                      props?.selectedFilter,
                      item?.id,
                      ent?.value,
                    )
                      ? '#eee'
                      : check(item?.id + ent?.id)
                      ? 'blue'
                      : '#d8d3d3',
                  },
                ]}>
                {item?.id === 'hotel_star' ? (
                  <View style={{marginRight: 3}}>
                    {check(item?.id + ent?.id) ? (
                      <AntDesign name="star" size={15} color="#fff" />
                    ) : (
                      <AntDesign name="star" size={15} color="#2c40ff" />
                    )}
                  </View>
                ) : null}
                <Text
                  style={[
                    buttonStyles.font13,
                    {
                      color: checkForMainIdWithValue전체(
                        props?.selectedFilter,
                        item?.id,
                        ent?.value,
                      )
                        ? 'grey'
                        : check(item?.id + ent?.id)
                        ? 'white'
                        : 'black',
                    },
                  ]}>
                  {ent?.value}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    );
  };

  //An error occurred in the process of opening SectionList before getting the searchFilters state value.

  return (
    <>
      <View style={{width: '100%', backgroundColor: '#fff', flex: 1}}>
        <ModalHeader
          setModal={props?.setmodalVisibleFilter}
          title={props?.title}
        />
        <View
          style={{
            marginTop: 10,
            paddingHorizontal: 20,
            marginBottom: 115,
          }}>
          <FlatList
            data={hotelSearchFiltersLoading ? null : searchFilters}
            renderItem={renderItem}
            keyExtractor={(item, index) => index.toString() + item?.title}
            ListEmptyComponent={
              hotelSearchFiltersLoading === true ? (
                <HotelSearchFiltersLoader />
              ) : null
            }
            showsVerticalScrollIndicator={false}
          />
        </View>
        <View
          style={{
            width: '100%',
            position: 'absolute',
            bottom: 20,
            backgroundColor: '#fff',
          }}>
          <TouchableOpacity
            style={styles.buttonItem}
            onPress={() => {
              props?.setmodalVisibleFilter(false);
              props?.setFetchHotels(!props?.fetchHotels);
            }}>
            <Text style={styles.buttonText}>{t('common:Apply')}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
}

export default Filter;
