import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {useTranslation} from 'react-i18next';
import ModalHeader from '../../../../Search/components/modalHeader';
import textStyles from '../../../../../assets/styles/text';
import buttonStyles from '../../../../../assets/styles/button';
import reserveDtStyles from '../../../../../assets/styles/reserveDetail';
import layoutStyles from '../../../../../assets/styles/layout';
import {NumbersWithCommas} from '../../../../../utils/functions';

const RateDetails = ({setModalVisiblePrice, rateDetail, setResvTF}) => {
  // const {setModalVisiblePrice, rateDetail} = props;
  const {t} = useTranslation();

  const close=()=>{
    setModalVisiblePrice(false);
    setResvTF(true);
  }
  return (
    <View style={{flex: 1}}>
      <ModalHeader
        title={t('common:rateDetail')}
        setModal={setModalVisiblePrice}
      />
      <View style={[layoutStyles.centerPadding, layoutStyles.boardTop24]}>
        <View style={reserveDtStyles.infoBox}>
          <Text style={reserveDtStyles.roomPriceTit}>
            {rateDetail?.room_name}
          </Text>
        </View>
        <View style={reserveDtStyles.roomInfoBox}>
          <View style={reserveDtStyles.roomPriceBox}>
            <Text style={reserveDtStyles.infoTit}>{t('common:roomFare')}</Text>
            <Text style={reserveDtStyles.priceInfoTxt}>
              {rateDetail?.daily_average?.title}{' '}
              {NumbersWithCommas(rateDetail?.daily_average?.price)}
            </Text>
          </View>
          <Text style={reserveDtStyles.infoTit}>
            {NumbersWithCommas(rateDetail?.exclusive?.price)}{' '}
            {t('common:currency')}
          </Text>
        </View>
        <View style={reserveDtStyles.infoBox}>
          <Text style={reserveDtStyles.infoTit}>{t('common:tax')}</Text>
          <Text style={reserveDtStyles.infoTit}>
            {NumbersWithCommas(rateDetail?.tax?.price)} {t('common:currency')}
          </Text>
        </View>
        <View style={[reserveDtStyles.infoBox]}>
          <Text style={[reserveDtStyles.infoTit, reserveDtStyles.totalWon]}>
            {t('common:totalPayPrice')}
          </Text>
          <Text style={[reserveDtStyles.infoTxt, reserveDtStyles.totalWon]}>
            {NumbersWithCommas(rateDetail?.total?.price)} {t('common:currency')}
          </Text>
        </View>
        <View style={[reserveDtStyles.infoBox, reserveDtStyles.total2]}>
          <Text style={[reserveDtStyles.topInfoTxt, textStyles.alertRed]}>
            {rateDetail?.refund_info}
          </Text>
        </View>
      </View>
      {/*
      <View style={reserveDtStyles.btnPriceBottom}>
        <TouchableOpacity
          style={[
            buttonStyles.btn,
            buttonStyles.btnSm,
            buttonStyles.bgBlue,
            buttonStyles.btnBdrNone,
            {
              position: 'absolute',
              bottom: 5,
            },
          ]}
          onPress={() => close()}>
          <Text style={buttonStyles.fontWhite}>{t('common:book')}</Text>
        </TouchableOpacity>
      </View>
        */}
    </View>
  );
};

export default RateDetails;
