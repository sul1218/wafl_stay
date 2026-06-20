import React, {useEffect, useState} from 'react';
import {
  View,
  SafeAreaView,
  TouchableOpacity,
  StatusBar,
  Platform,
  FlatList,
  Dimensions,
  Alert,
} from 'react-native';
import {useTranslation} from 'react-i18next';

import layoutStyles from '../../assets/styles/layout';
import communityStyles from '../../assets/styles/community';
import buttonStyles from '../../assets/styles/button';

import Header from '../../components/Inc/HeaderComponent'; //hearder
import Text from '../../components/Inc/TextComponent'; //font
import EmptyComponent from '../../components/Inc/EmptyComponent';
import ButtonComponent from '../../components/Inc/ButtonComponent'; //button component
import FastImage from 'react-native-fast-image';
import {useDispatch, useSelector} from 'react-redux';
import {overseasTravelCreators} from './redux/overseasTravel.action';
import {NumbersWithCommas, cutStringAfterT} from '../../utils/functions';
import OverseasTravelLoader from '../../components/skeltonLoaders/overseasTravelLoader';
import moment from 'moment';

const OverseasList = ({navigation}) => {
  const {t, i18n} = useTranslation();
  const selectedLanguageCode = i18n.language;
  const dispatch = useDispatch();
  const windowWidth = Dimensions.get('window').width;

  const {nations, travelPackages} = useSelector(
    state => state?.overseasTravels,
  );
  const {overseasPackagesLoading} = useSelector(state => state?.loadingStates);

  const [nationIndex, setNationIndex] = useState(0);
  const [nationID, setNationID] = useState('all');
  const [salesId, setSalesId] = useState(['all']);
  const sales = [
    {
      id: 1,
      title: t('common:sale'),
    },
    {
      id: 2,
      title: t('common:salesEnd'),
    },
  ];

  function findNationNameByIdx(idx) {
    const foundItem = nations?.data?.dataList?.find(item => item.idx === idx);

    if (foundItem) {
      return foundItem.nation_name;
    } else {
      return 'Nation';
    }
  }

  const entire = {
    del_YN: 'N',
    idx: 'all',
    nation_name: '전체',
    reg_date: '2023-09-03T15:00:00.000Z',
    use_YN: 'Y',
  };

  useEffect(() => {
    dispatch(overseasTravelCreators.nationList({lang: selectedLanguageCode}));
  }, []);

  useEffect(() => {
    dispatch(
      overseasTravelCreators.travelPackage({
        state: salesId,
        nation: nationID,
        lang: selectedLanguageCode,
      }),
    );
  }, [salesId, nationID]);

  const renderNations = ({item, index}) => {
    return (
      <TouchableOpacity
        onPress={() => {
          setNationIndex(index), setNationID(item?.idx);
        }}
        style={[
          layoutStyles.link,
          index === nationIndex ? layoutStyles.isSelected : null,
          {marginRight: 15},
        ]}>
        <Text style={[layoutStyles.linkTxt, layoutStyles.isSelectedTxt]}>
          {item?.nation_name}
        </Text>
      </TouchableOpacity>
    );
  };

  const renderPackage = ({item}) => {
    const date = moment().format('YYYY-MM-DD');
    const sdate = moment(item.sdate).subtract(1, 'days').format('YYYY-MM-DD');
    const edate = moment(item.edate).subtract(1, 'days').format('YYYY-MM-DD');
    const TF = moment(date).isBetween(sdate, edate, undefined, '[]');
    return (
      <View style={[communityStyles.item, TF === false ? {opacity: 0.5} : ``]}>
        <TouchableOpacity
          onPress={() => {
            if (TF) {
              navigation.navigate('OverseasDetail', {idx: item?.idx});
            } else {
              Alert.alert(
                ' ',
                t('common:productExpired'),
                [
                  {
                    text: 'ok',
                    onPress: () => {},
                    style: 'cancel',
                  },
                ],
                {
                  cancelable: false,
                },
              );
            }
          }}>
          <View style={[communityStyles.itemWrap, communityStyles.flexStart]}>
            <View style={communityStyles.imgBox}>
              <FastImage
                source={{uri: item?.thumbnai_url}}
                style={communityStyles.infoThumbnail}
              />
              <View style={communityStyles.tagWrap}>
                <View style={communityStyles.tag}>
                  <Text style={communityStyles.tagTxt}>
                    {findNationNameByIdx(item?.nation)}
                  </Text>
                </View>
              </View>
            </View>
            <View style={communityStyles.itemBox}>
              <Text
                style={[communityStyles.title, communityStyles.itemTit]}
                numberOfLines={2}
                ellipsizeMode="tail">
                {item?.title}
              </Text>
              <Text style={communityStyles.date}>
                {cutStringAfterT(item?.sdate)} ~ {cutStringAfterT(item?.edate)}
              </Text>
              <View style={communityStyles.packageTextWrap}>
                <Text style={communityStyles.tagTxt}>
                  여행기간 : {item?.sales_period}
                </Text>
                <Text style={communityStyles.tagTxt}>
                  출발일자 : {cutStringAfterT(item?.departure_date)}
                </Text>
              </View>
              <Text style={communityStyles.price}>
                {NumbersWithCommas(item?.amount)} {t('common:currency')}
              </Text>
            </View>
          </View>
        </TouchableOpacity>
      </View>
    );
  };

  const salesType = id => {
    salesId.includes(id) ? setSalesId(['all']) : setSalesId([id]);
  };

  const renderButtons = ({item}) => {
    return (
      <View style={{width: windowWidth / 2}}>
        <ButtonComponent
          onPress={() => salesType(item?.id)}
          title={item?.title}
          style={[
            salesId[0] === item?.id
              ? buttonStyles.bgBlue
              : buttonStyles.bgWhite,
            buttonStyles.btnSm,
            {width: (windowWidth / 100) * 47},
          ]}
          textType={[
            salesId[0] === item?.id
              ? buttonStyles.fontWhite
              : buttonStyles.fontBlack,
            buttonStyles.font15,
          ]}
        />
      </View>
    );
  };

  if (Platform.OS === 'android') {
    StatusBar.setBackgroundColor('#000');
    // StatusBar.setTranslucent(false);
    StatusBar.setBarStyle('light-content');
  }
  return (
    <SafeAreaView style={[layoutStyles.container, layoutStyles.containerBlack]}>
      <StatusBar
        translucent={false}
        backgroundColor={'#000'}
        barStyle={'light-content'}
      />
      <View style={layoutStyles.container}>
        <Header title={t('common:packageTravelProducts')} />

        {/* tab selected : add 'layoutStyles.isSelected, layoutStyles.isSelectedTxt' */}
        <View style={layoutStyles.tab}>
          {nations?.data?.dataList ? (
            <FlatList
              data={[entire, ...nations?.data?.dataList]}
              renderItem={renderNations}
              horizontal
              showsHorizontalScrollIndicator={false}
            />
          ) : null}
        </View>

        <View
          style={[
            {
              marginTop: 10,
            },
          ]}>
          <FlatList
            data={sales}
            renderItem={renderButtons}
            horizontal
            scrollEnabled={false}
            showsHorizontalScrollIndicator={false}
          />
        </View>
        {/* data list */}
        <View style={[layoutStyles.centerPadding, {paddingBottom: 160}]}>
          <View style={[communityStyles.listWrap]}>
            <FlatList
              data={
                overseasPackagesLoading ? [] : travelPackages?.data?.dataList
              }
              renderItem={renderPackage}
              showsVerticalScrollIndicator={false}
              ListEmptyComponent={
                overseasPackagesLoading ? (
                  <OverseasTravelLoader />
                ) : (
                  <EmptyComponent>{t('common:onReady')}</EmptyComponent>
                )
              }
            />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default OverseasList;
