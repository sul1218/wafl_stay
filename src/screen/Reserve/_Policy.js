import React from 'react';
import {FlatList, View, ScrollView} from 'react-native';
import layoutStyles from '../../assets/styles/layout';
import reserveStyles from '../../assets/styles/reserve';
import Text from '../../components/Inc/TextComponent';
import {useTranslation} from 'react-i18next';
import FastImage from 'react-native-fast-image';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {useSelector} from 'react-redux';
import ModalHeader from '../Search/components/modalHeader';

export default function Policy({setModalVisible}) {
  const {t} = useTranslation();
  const {hotelDetail} = useSelector(state => state?.hotelDetail);

  return (
    <View style={{flex: 1, backgroundColor: '#fff'}}>
      <ModalHeader title={t('common:policy')} setModal={setModalVisible} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{width: '90%', alignSelf: 'center', marginTop: 15}}>
        <View style={[reserveStyles.box2]}>
          <View style={[layoutStyles.flexRowStart, {alignItems: 'center'}]}>
            <FastImage
              source={require('../../assets/img/icon_checkin.png')}
              style={reserveStyles.iconHotelSvc}
            />
            <Text style={reserveStyles.contTit}>{t('common:checkIn')}</Text>
          </View>
          <View style={layoutStyles.flexRowStart2}>
            <View style={reserveStyles.dot} />
            <Text style={reserveStyles.contTxt}>
              {t('common:checkIn')}: {hotelDetail?.check_in?.begin_time} ~{' '}
              {hotelDetail?.check_in?.end_time}
            </Text>
          </View>
          <View style={layoutStyles.flexRowStart2}>
            <View style={reserveStyles.dot} />
            <Text style={reserveStyles.contTxt}>
              {t('common:lateCheckoutPossible')}
            </Text>
          </View>
          <View style={layoutStyles.flexRowStart2}>
            <View style={reserveStyles.dot} />
            <Text style={reserveStyles.contTxt}>
              {t('common:minimumCheckinAge')}
              {hotelDetail?.check_in?.min_age} years
            </Text>
          </View>
        </View>
        <View style={[reserveStyles.box2]}>
          <View style={[layoutStyles.flexRowStart, {alignItems: 'center'}]}>
            <FastImage
              source={require('../../assets/img/icon_checkout.png')}
              style={reserveStyles.iconHotelSvc}
            />
            <Text style={reserveStyles.contTit}>{t('common:checkOut')}</Text>
          </View>
          <View style={layoutStyles.flexRowStart2}>
            <View style={reserveStyles.dot} />
            <Text style={reserveStyles.contTxt}>
              {t('common:checkOut')}: {t('common:until')}{' '}
              {hotelDetail?.checkout}
            </Text>
          </View>
        </View>
        <View style={[reserveStyles.box2]}>
          <View style={[layoutStyles.flexRowStart, , {alignItems: 'center'}]}>
            <FastImage
              source={require('../../assets/img/icon_help.png')}
              style={reserveStyles.iconHotelSvc}
            />
            <Text style={reserveStyles.contTit}>
              {t('common:specialCheckin')}
            </Text>
          </View>
          <View style={layoutStyles.flexRowStart2}>
            <View style={reserveStyles.dot} />
            <Text style={reserveStyles.contTxt}>
              {/* {t('common:frontdeskStaffAssist')} */}
              {hotelDetail?.check_in?.special_instructions}
            </Text>
          </View>

          <View
            style={[
              layoutStyles.flexRowStart2,
              {marginTop: 20, alignItems: 'center'},
            ]}>
            <FastImage
              source={require('../../assets/img/icon_pet.png')}
              style={reserveStyles.iconHotelSvc}
            />
            <Text style={reserveStyles.contTit}>{t('common:pets')}</Text>
          </View>
          <FlatList
            data={hotelDetail?.pets}
            renderItem={({item}) => {
              return (
                <View style={layoutStyles.flexRowStart2}>
                  <View style={reserveStyles.dot} />
                  <Text style={reserveStyles.contTxt}>{item?.name}</Text>
                </View>
              );
            }}
          />

          <View
            style={[
              layoutStyles.flexRowStart2,
              {marginTop: 20, alignItems: 'center'},
            ]}>
            <View style={layoutStyles.iconCircle}>
              <MaterialCommunityIcons
                name="account-child-outline"
                size={23}
                color="#656565"
              />
            </View>
            <Text style={reserveStyles.contTit}>{t('common:childs')}</Text>
          </View>
          <FlatList
            data={hotelDetail?.child_and_bed}
            renderItem={({item}) => {
              return (
                <View style={layoutStyles.flexRowStart2}>
                  <View style={reserveStyles.dot} />
                  <Text style={reserveStyles.contTxt}>{item?.name}</Text>
                </View>
              );
            }}
          />

          <View
            style={[
              layoutStyles.flexRowStart2,
              {marginTop: 20, alignItems: 'center'},
            ]}>
            <View style={layoutStyles.iconCircle}>
              <MaterialIcons name="payment" size={20} color="#656565" />
            </View>
            <Text style={reserveStyles.contTit}>
              {t('common:paymentMethods')}
            </Text>
          </View>
          <FlatList
            data={hotelDetail?.pay_method}
            renderItem={({item}) => {
              return (
                <View style={layoutStyles.flexRowStart2}>
                  <View style={reserveStyles.dot} />
                  <Text style={reserveStyles.contTxt}>{item?.name}</Text>
                </View>
              );
            }}
          />
        </View>
      </ScrollView>
    </View>
  );
}
