import React from 'react';
import {View} from 'react-native';
import layoutStyles from '../../assets/styles/layout'; //layout style
import reserveDtStyles from '../../assets/styles/reserveDetail'; //reserve style
import textStyles from '../../assets/styles/text'; //text style
import Text from '../../components/Inc/TextComponent'; //text component
import {useTranslation} from 'react-i18next';
import FastImage from 'react-native-fast-image';
import moment from 'moment';
import {NumbersWithCommas} from '../../utils/functions';

export default function ReservedHotelInfo(props) {
  //DetailData
  const {DetailData, order_no} = props;

  const {t} = useTranslation();

  return (
    <>
      <View style={[reserveDtStyles.detailBorderWrapTop]}>
        <View style={[reserveDtStyles.infoBox]}>
          <Text style={reserveDtStyles.infoTit}>{t('common:hotelInfo')}</Text>
          <View style={layoutStyles.icoBlack}>
            <Text style={layoutStyles.icoBlackTxt}>
              {DetailData?.resv_status_cd === 'RV10'
                ? `${t('common:reservationComplete')}`
                : DetailData?.resv_status_cd === 'RV90'
                ? `${t('common:refundCompleted')}`
                : `${t('common:visitComplete')}`}
            </Text>
          </View>
        </View>
        <View style={[reserveDtStyles.infoBox]}>
          <FastImage
            source={{uri: DetailData?.hotel_info?.hotel_thumb}}
            style={reserveDtStyles.infoThumbnail}
          />
          <View style={reserveDtStyles.infos}>
            <Text
              style={
                reserveDtStyles.infoTit
              }>{`${DetailData?.hotel_info?.hotel_name}`}</Text>
            <Text style={reserveDtStyles.topInfoTxt}>
              {t('common:reservationNumber')}{' '}
              <Text style={textStyles.blue}>{`${DetailData?.order_no}`}</Text>
            </Text>
            <Text style={[reserveDtStyles.topInfoTxt, reserveDtStyles.txtBtS]}>
              {t('common:checkIn')}
            </Text>
            <Text style={reserveDtStyles.topInfoTxt}>
              {`${DetailData?.check_in}`}
            </Text>
            <Text style={[reserveDtStyles.topInfoTxt, reserveDtStyles.txtBtS]}>
              {t('common:checkOut')}
            </Text>
            <Text style={reserveDtStyles.topInfoTxt}>
              {`${DetailData?.check_out}`}
            </Text>
            <View style={reserveDtStyles.icoBlue}>
              <Text style={[reserveDtStyles.icoBlueTxt, textStyles.white]}>
                {`${DetailData?.nightly_cnt}`}
              </Text>
            </View>
          </View>
        </View>
      </View>
      <View style={[reserveDtStyles.detailBorderWrap]}>
        <View style={reserveDtStyles.infoBox}>
          <Text style={reserveDtStyles.infoTit}>{t('common:roomInfo')}</Text>
        </View>
        <View style={reserveDtStyles.infoBox}>
          <Text style={reserveDtStyles.infoTxt}>{t('common:guestRoom')}</Text>
          <Text
            style={
              reserveDtStyles.infoTxt
            }>{`${DetailData?.room_info?.room_name}`}</Text>
        </View>
        <View style={reserveDtStyles.infoBox}>
          <Text style={reserveDtStyles.infoTxt}>{t('common:bedType')}</Text>
          <Text
            style={
              reserveDtStyles.infoTxt
            }>{`${DetailData?.room_info?.room_bed}`}</Text>
        </View>
        <View style={reserveDtStyles.infoBox}>
          <Text style={reserveDtStyles.infoTxt}>
            {t('common:numberOfPeople')}
          </Text>
          <Text
            style={
              reserveDtStyles.infoTxt
            }>{`${DetailData?.room_info?.room_occupancy}`}</Text>
        </View>
      </View>
      <View style={[reserveDtStyles.detailBorderWrap]}>
        <View style={reserveDtStyles.infoBox}>
          <Text style={reserveDtStyles.infoTit}>{t('common:payInfo')}</Text>
          {DetailData?.refund_info?.refundable === true &&
          DetailData?.resv_status_cd !== 'RV90' ? (
            <Text style={[reserveDtStyles.topInfoTxt, textStyles.blue]}>
              {DetailData?.resv_status_cd === 'RV90'
                ? `${t('common:refundCompleted')}`
                : `${DetailData?.refund_info?.notice}`}
            </Text>
          ) : (
            <Text style={[reserveDtStyles.topInfoTxt, textStyles.alertRed]}>
              {DetailData?.resv_status_cd === 'RV90'
                ? `${t('common:refundCompleted')}`
                : `${DetailData?.refund_info?.notice}`}
            </Text>
          )}
        </View>
        <View style={reserveDtStyles.infoBox}>
          <Text style={reserveDtStyles.infoTxt}>{t('common:roomFare')}</Text>
          <Text style={reserveDtStyles.infoTxt}>
            {NumbersWithCommas(DetailData?.pay_info?.except_amt)}{' '}
            {t('common:currency')}
          </Text>
        </View>
        <View style={reserveDtStyles.infoBox}>
          <Text style={reserveDtStyles.infoTxt}>{t('common:tax')}</Text>
          <Text style={reserveDtStyles.infoTxt}>
            {NumbersWithCommas(DetailData?.pay_info?.tax_amt)}{' '}
            {t('common:currency')}
          </Text>
        </View>
        <View style={reserveDtStyles.infoBox}>
          <Text style={reserveDtStyles.infoTxt}>{t('common:depositPay')}</Text>
          <Text style={reserveDtStyles.infoTxt}>
            {NumbersWithCommas(DetailData?.pay_info?.resv_amt)}{' '}
            {t('common:currency')}
          </Text>
        </View>
        <View style={reserveDtStyles.infoBox}>
          <Text style={reserveDtStyles.infoTxt}>{t('common:discount')}</Text>
          <Text style={reserveDtStyles.infoTxt}>
            {NumbersWithCommas(DetailData?.pay_info?.dc_amt)}{' '}
            {t('common:currency')}
          </Text>
        </View>
        <View style={[reserveDtStyles.infoBox, reserveDtStyles.totalPrice]}>
          <Text style={reserveDtStyles.infoTxt}>
            {t('common:totalPayPrice')}
          </Text>
          <Text style={[reserveDtStyles.infoTxt, reserveDtStyles.totalPrice]}>
            {NumbersWithCommas(DetailData?.pay_info?.pay_amt)}{' '}
            {t('common:currency')}
          </Text>
        </View>
        <View style={reserveDtStyles.infoBox}>
          <Text style={reserveDtStyles.infoTxt}>{t('common:paidWay')}</Text>
          {/* <Text style={reserveDtStyles.infoTxt}>{t('common:creditCard')}</Text> */}
          <Text
            style={
              reserveDtStyles.infoTxt
            }>{`${DetailData?.pay_info?.pay_method}`}</Text>
        </View>
        <View style={reserveDtStyles.infoBox}>
          <Text style={reserveDtStyles.infoTxt}>{t('common:paidDate')}</Text>
          <Text
            style={
              reserveDtStyles.infoTxt
            }>{`${DetailData?.pay_info?.pay_dtm}`}</Text>
        </View>
      </View>
    </>
  );
}
