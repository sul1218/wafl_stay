import React, {useState} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import moment from 'moment';
import reserveDtStyles from '../../../../../assets/styles/reserveDetail';
import layoutStyles from '../../../../../assets/styles/layout';
import buttonStyles from '../../../../../assets/styles/button';
import textStyles from '../../../../../assets/styles/text';
import ButtonComponent from '../../../../../components/Inc/ButtonComponent';
import ModalComponent from '../../../../../components/Inc/Modal';
import FastImage from 'react-native-fast-image';

const RenderHotelRooms = ({item, index, roomsPayload}) => {
  const navigation = useNavigation();
  const {t} = useTranslation();
  const {loginUser} = useSelector(state => state.user);
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <View
      style={[
        reserveDtStyles.itemWrap,
        index === 0 ? reserveDtStyles.noBorder : null,
      ]}>
      <View style={[layoutStyles.flexRowStart2, reserveDtStyles.infoBox]}>
        <FastImage
          source={{uri: item?.room_images[0]}}
          style={[reserveDtStyles.infoThumbnail, {resizeMode: 'cover'}]}
        />
        <View style={reserveDtStyles.infos}>
          <Text style={reserveDtStyles.infoTit}>{item?.room_name}</Text>
          <View style={reserveDtStyles.roomInfos}>
            <View style={reserveDtStyles.roomInfoWrap}>
              <FastImage
                source={require('../../../../../assets/img/icon_people.png')}
                style={reserveDtStyles.icoInfo}
              />
              <Text style={[reserveDtStyles.roomInfoTxt]}>
                {t('common:maximum')} {item?.max_people} {t('common:people')}
              </Text>
            </View>
            <View style={reserveDtStyles.roomInfoWrap}>
              <FastImage
                source={require('../../../../../assets/img/icon_space.png')}
                style={reserveDtStyles.icoInfo}
              />
              <Text style={[reserveDtStyles.roomInfoTxt]}>
                {t('common:area')} : <Text>{item?.area}</Text>
              </Text>
            </View>
            <View style={reserveDtStyles.roomInfoWrap}>
              <FastImage
                source={require('../../../../../assets/img/icon_bed.png')}
                style={reserveDtStyles.icoInfo}
              />
              <Text style={[reserveDtStyles.roomInfoTxt]}>{item?.bed}</Text>
            </View>
          </View>
        </View>
      </View>
      <View style={reserveDtStyles.priceBox}>
        <View style={reserveDtStyles.prieBoxLeft}>
          <Text style={reserveDtStyles.priceInfoTxt}>
            {item?.refund_condition?.end
              ? t('common:refundPossible')
              : t('common:refundNotPossible')}
          </Text>
          <Text style={reserveDtStyles.priceInfoTxt}>
            {item?.refund_condition?.end
              ? `${t('common:until')} ${moment(
                  item?.refund_condition?.end,
                ).format('YY.MM.DD HH:mm')}`
              : null}
          </Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('RoomDetail', item)}
            style={[layoutStyles.flexRowStart, reserveDtStyles.priceInfoBtn]}>
            <FastImage
              source={require('../../../../../assets/img/icon_alert.png')}
              style={reserveDtStyles.iconBtnAlert}
            />
            <Text style={[reserveDtStyles.alertTxt, textStyles.blue]}>
              {t('common:roomInfo')}
            </Text>
          </TouchableOpacity>
        </View>
        <View style={reserveDtStyles.priceArea}>
          <Text style={reserveDtStyles.price}>
            {item?.day_amt}
            {t('common:currency')}
          </Text>
          <Text style={reserveDtStyles.priceTotal}>
            ({t('common:totalCharge')} : {item?.toto_amt}
            {t('common:currency')} ~)
          </Text>
          <Text style={reserveDtStyles.priceStandard}>
            {t('common:perRoomNight')}
          </Text>
        </View>
      </View>
      <View style={[buttonStyles.roomButton, buttonStyles.wrapSpace]}>
        <ButtonComponent
          title={t('common:book')}
          style={[
            item?.reservation_available
              ? buttonStyles.bgBlue
              : buttonStyles.bgGray,
            buttonStyles.btnSm,
            buttonStyles.btn2,
          ]}
          disabled={item?.reservation_available ? false : true}
          textType={[
            item?.reservation_available
              ? buttonStyles.fontWhite
              : buttonStyles.fontBlack,
            buttonStyles.font15,
          ]}
          onPress={() => {
            loginUser?.accessToken
              ? navigation.navigate('HReserve', {
                  title: {roomData: item, hotel: roomsPayload},
                })
              : setModalVisible(!modalVisible);
          }}
        />
        <ButtonComponent
          title={t('common:roomGallery')}
          style={[buttonStyles.lineBlue, buttonStyles.btnSm, buttonStyles.btn2]}
          textType={[buttonStyles.fontBlue, buttonStyles.font15]}
          onPress={() =>
            navigation.navigate('Gallery', {images: item?.room_images})
          }
        />
      </View>
      <ModalComponent
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}>
        <Text style={textStyles.modalText}>
          {t('common:canImakeAReservationAfterLogin')}
        </Text>
        <View style={[buttonStyles.roomButton, buttonStyles.wrapSpace]}>
          <ButtonComponent
            title={t('common:nonMembersReservation')}
            style={[
              buttonStyles.bgWhite,
              buttonStyles.btnSm,
              buttonStyles.many,
            ]}
            textType={[buttonStyles.fontBlack, buttonStyles.font15]}
            onPress={() => {
              navigation.navigate('HReserve', {
                title: {
                  roomData: item,
                  hotel: roomsPayload,
                },
              });
              setModalVisible(false);
            }}
          />
          <ButtonComponent
            title={t('common:doLogin')}
            style={[buttonStyles.bgBlue, buttonStyles.btnSm, buttonStyles.many]}
            textType={[buttonStyles.fontWhite, buttonStyles.font15]}
            onPress={() => {
              navigation.navigate('Login', {
                nav: 'HReserve',
                title: {
                  roomData: item,
                  hotel: roomsPayload,
                },
              }),
                setModalVisible(false);
            }}
          />
        </View>
      </ModalComponent>
    </View>
  );
};

export default RenderHotelRooms;
