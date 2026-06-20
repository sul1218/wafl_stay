import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  FlatList,
  Pressable,
  Modal,
  Dimensions,
  TouchableOpacity,
  Alert,
} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useSelector} from 'react-redux';
import textStyles from '../../../../../assets/styles/text';
import buttonStyles from '../../../../../assets/styles/button';
import reserveStyles from '../../../../../assets/styles/reserve';
import ButtonComponent from '../../../../../components/Inc/ButtonComponent'; //Button component
import reserveDtStyles from '../../../../../assets/styles/reserveDetail';
import RenderHotelImages from '../renderhotelImages';
import layoutStyles from '../../../../../assets/styles/layout';
import ModalComopnent from '../../../../../components/Inc/Modal';
import {useNavigation} from '@react-navigation/native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {Var} from '../../../../../assets/styles/var';
import RateDetails from '../rateDetails';
import HotelRoomsLoader from '../../../../../components/skeltonLoaders/hotelRoomsLoader';
import Ionicons from 'react-native-vector-icons/Ionicons';
import RoomInfo from '../roomInfo';
import {Icons} from '../../../../../config/constants/utilities';
import {
  NumbersWithCommas,
  createGrouping,
} from '../../../../../utils/functions';

const RenderRoomsNewDesign = ({items, roomsPayload, screen}) => {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const height = Dimensions.get('window').height;
  const [modalVisible, setModalVisible] = useState(false);
  const [roomInfoVisible, setRoomInfoVisible] = useState(false);
  const [selectedBedGroupRateId, setSelectedBedGroupRateId] = useState('');
  const [selectedBedGroupItem, setSelectedBedGroupItem] = useState();
  const [modalVisiblePrice, setModalVisiblePrice] = useState(false);
  const [TokenTF, setTokenTF] = useState(false);
  const {hotelRoomsLoading} = useSelector(state => state?.loadingStates);
  const [resvTF, setResvTF] = useState(false);
  const [resvData, setResvData] = useState({
    rate_id: '',
    available_token: '',
    token: '',
    bed_group_id: '',
    rate_detail: '',
  });

  const {loginUser} = useSelector(state => state.user);
  useEffect(() => {
    loginUser?.accessToken ? setTokenTF(true) : setTokenTF(false);
  }, [loginUser]);

  const renderImages = ({item, index}) => {
    return (
      <RenderHotelImages
        item={item}
        index={index}
        screen={screen}
        imageLength={items?.room_images?.length}
        title={t('common:roomGallery')}
        galleryImages={items?.room_images}
      />
    );
  };
  const amenitiesRenderItem = ({item, index}) => {
    return (
      <View style={reserveStyles.alertWrap}>
        {item?.icon}
        {item?.groups.map(subItem => {
          return (
            <Text style={[reserveDtStyles.roomInfoTxt]}>{subItem?.name}</Text>
          );
        })}
      </View>
    );
  };
  const [dataParams, setDataParams] = useState({});
  const onBooking = ({rate_id, available_token, token, bed_group_id}) => {
    if (TokenTF === false) {
      setModalVisible(!modalVisible);
      setDataParams({
        rate_id,
        available_token,
        token,
        bed_group_id,
      });
    } else {
      setModalVisible(false);
      setDataParams({
        rate_id,
        available_token,
        token,
        bed_group_id,
      });
    }
  };

  const onBooking2 = ({
    rate_id,
    available_token,
    token,
    bed_group_id,
    rate_detail,
  }) => {
    setResvData({
      rate_id: rate_id,
      available_token: available_token,
      token: token,
      bed_group_id: bed_group_id,
      rate_detail: rate_detail,
    });
    setModalVisiblePrice(true);
  };

  useEffect(() => {
    if (TokenTF) {
      navigation.navigate(
        screen === 'Reserve' ? 'ReserveHReserve' : 'HReserve',
        {
          title: {
            dataParams: dataParams,
            roomData: items,
            hotel: roomsPayload,
          },
        },
      );
    }
  }, [dataParams]);

  useEffect(() => {
    if (resvTF) {
      if (TokenTF === false) {
        setResvTF(false);
        setModalVisible(false);
        setDataParams(resvData);
      } else {
        setResvTF(false);
        setModalVisible(false);
        setDataParams(resvData);
      }
    }
  }, [resvTF]);

  useEffect(() => {
    if (modalVisiblePrice === false) {
      setResvData({
        rate_id: '',
        available_token: '',
        token: '',
        bed_group_id: '',
      });
    }
  }, [modalVisiblePrice]);

  return (
    <>
      {hotelRoomsLoading ? (
        <HotelRoomsLoader />
      ) : (
        <>
          <FlatList
            data={items?.room_images}
            horizontal
            showsHorizontalScrollIndicator={false}
            pagingEnabled
            renderItem={renderImages}
          />
          <View style={[layoutStyles.centerPadding]}>
            <View style={[reserveStyles.infoRoomItem]}>
              <View>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <Text style={reserveDtStyles.infoTit}>
                    {items?.room_name}
                  </Text>
                  <TouchableOpacity
                    onPress={() => {
                      setRoomInfoVisible(true);
                    }}>
                    <AntDesign
                      name="exclamationcircleo"
                      color={Var.green}
                      size={15}
                      style={{marginLeft: 6}}
                    />
                  </TouchableOpacity>
                </View>
                <View>
                  <Text style={{color: '#333'}}>
                    {items?.rates[0].bed_groups[0].description}
                  </Text>
                </View>
              </View>
              <FlatList
                data={items?.rates}
                renderItem={({item, index}) => {
                  return (
                    <>
                      <View style={reserveStyles.infoRoomItemWrap}>
                        <View style={reserveStyles.infoTxt}>
                          <View style={reserveStyles.alertWrap}>
                            {item?.refundable === true ? (
                              <Text style={textStyles.alertBlack}>
                                {t('common:refundPossible')}
                                {/* {item?.refund_condition} */}
                              </Text>
                            ) : (
                              <Text style={textStyles.alertRed}>
                                {t('common:refundNotPossible')}
                              </Text>
                            )}
                            <TouchableOpacity
                              onPress={() =>
                                Alert.alert(
                                  t('common:alert'),
                                  item?.rate_detail?.refund_alert,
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
                                )
                              }>
                              <AntDesign
                                name="exclamationcircleo"
                                color={
                                  item?.refundable === true
                                    ? Var.black
                                    : Var.red
                                }
                                size={13}
                                style={{marginLeft: 3}}
                              />
                            </TouchableOpacity>
                          </View>

                          <View style={{marginTop: 5}} />

                          {item?.refundable === true ? (
                            <View>
                              <Text style={{color: '#000'}}>
                                {item?.rate_detail?.refund_info}
                              </Text>
                            </View>
                          ) : // item?.refund_condition?.map(item => {
                          //     return (
                          //       <>
                          //         <View style={reserveStyles.alertWrap}>
                          //           <Text style={textStyles.alertGreen}>
                          //             {t('common:canclePenality')} (
                          //             {item?.percent})
                          //           </Text>
                          //         </View>
                          //         <Text style={[reserveDtStyles.roomInfoTxt]}>
                          //           {item?.start} ~
                          //         </Text>
                          //         <Text style={[reserveDtStyles.roomInfoTxt]}>
                          //           {item?.end}
                          //         </Text>
                          //       </>
                          //     );
                          //   })
                          null}
                          <FlatList
                            data={createGrouping(item?.amenities, Icons(t))}
                            renderItem={amenitiesRenderItem}
                          />
                          {/* {item?.amenities?.map(item => {
                            return (
                              <View style={reserveStyles.alertWrap}>
                                <View style={reserveStyles.iconCheck} />
                                <Text style={[reserveDtStyles.roomInfoTxt]}>
                                  {item?.name}
                                </Text>
                              </View>
                            );
                          })} */}
                          <View>
                            {item?.bed_groups.length > 1 &&
                              item?.bed_groups?.map(bed => {
                                return (
                                  <TouchableOpacity
                                    onPress={() => {
                                      setSelectedBedGroupRateId(item?.rate_id);
                                      setSelectedBedGroupItem(bed);
                                    }}
                                    style={{
                                      flexDirection: 'row',
                                      marginTop: 10,
                                    }}>
                                    <Ionicons
                                      name={
                                        selectedBedGroupItem?.id === bed?.id &&
                                        selectedBedGroupRateId === item?.rate_id
                                          ? 'radio-button-on'
                                          : 'radio-button-off'
                                      }
                                      size={20}
                                      color={'blue'}
                                    />
                                    <Text
                                      style={{color: '#000', marginLeft: 5}}>
                                      {bed?.description}
                                    </Text>
                                  </TouchableOpacity>
                                );
                              })}
                          </View>
                        </View>
                        <View style={reserveStyles.infoPrice}>
                          {item?.dc_ratio > 0 ? (
                            <>
                              <View
                                style={{
                                  paddingHorizontal: 5,
                                  height: 20,
                                  backgroundColor: '#FFD700',
                                  borderRadius: 10,
                                  justifyContent: 'center',
                                }}>
                                <Text
                                  style={{
                                    color: '#000',
                                    fontSize: 9,
                                    textAlign: 'center',
                                  }}>
                                  {item?.promotions}
                                </Text>
                              </View>
                              <Text style={reserveStyles.discountPrice}>
                                {NumbersWithCommas(item?.origin_amt)}
                                <Text style={reserveStyles.discountPriceTotal}>
                                  {t('common:kRWPrice')}
                                </Text>
                              </Text>
                            </>
                          ) : null}

                          <Text style={reserveStyles.price}>
                            {NumbersWithCommas(item?.day_amt)}{' '}
                            <Text style={reserveStyles.priceTotal}>
                              {t('common:kRWPrice')}
                            </Text>
                          </Text>
                          <Text style={reserveStyles.priceTotal}>
                            {t('common:includingTax')}
                          </Text>
                          <Text style={reserveStyles.totalPriceTotal}>
                            Total cost:{NumbersWithCommas(item?.toto_amt)}
                            <Text style={reserveStyles.totalPriceTotal}>
                              ({t('common:kRWPrice')})
                            </Text>
                          </Text>
                          <Pressable
                            onPress={() => {
                              setModalVisiblePrice(true);
                              if (item?.bed_groups.length > 1) {
                                if (selectedBedGroupRateId == item?.rate_id) {
                                  onBooking2({
                                    rate_id: item?.rate_id,
                                    available_token: item?.available_token,
                                    token: selectedBedGroupItem?.token,
                                    bed_group_id: selectedBedGroupItem?.id,
                                    rate_detail: item.rate_detail,
                                  });
                                } else {
                                  alert('Please Select Bed Group first');
                                }
                              } else {
                                onBooking2({
                                  rate_id: item?.rate_id,
                                  available_token: item?.available_token,
                                  token: item?.bed_groups?.[0]?.token,
                                  bed_group_id: item?.bed_groups?.[0]?.id,
                                  rate_detail: item.rate_detail,
                                });
                              }
                            }}
                            style={{
                              width: '100%',
                              flexDirection: 'row',
                              alignItems: 'flex-end',
                              justifyContent: 'flex-end',
                              marginTop: 5,
                            }}>
                            <Text
                              style={{
                                fontSize: 14,
                                fontFamily: Var.defaultFont,
                                color: Var.blue,
                              }}>
                              {t('common:rateDetail')}
                            </Text>
                            <AntDesign
                              name="right"
                              color={Var.blue}
                              size={15}
                            />
                          </Pressable>
                          <ButtonComponent
                            title={t('common:book')}
                            style={[
                              item?.reservation_available
                                ? buttonStyles.bgBlue
                                : buttonStyles.bgGray,
                              // buttonStyles.bgBlue,
                              reserveStyles.btnBook,
                            ]}
                            disabled={
                              item?.reservation_available ? false : true
                            }
                            textType={[
                              item?.reservation_available
                                ? buttonStyles.fontWhite
                                : buttonStyles.fontBlack,
                              // buttonStyles.fontWhite,
                              buttonStyles.font15,
                            ]}
                            onPress={() => {
                              if (item?.bed_groups.length > 1) {
                                if (selectedBedGroupRateId == item?.rate_id) {
                                  onBooking({
                                    rate_id: item?.rate_id,
                                    available_token: item?.available_token,
                                    token: selectedBedGroupItem?.token,
                                    bed_group_id: selectedBedGroupItem?.id,
                                  });
                                } else {
                                  alert('Please Select Bed Group first');
                                }
                              } else {
                                onBooking({
                                  rate_id: item?.rate_id,
                                  available_token: item?.available_token,
                                  token: item?.bed_groups?.[0]?.token,
                                  bed_group_id: item?.bed_groups?.[0]?.id,
                                });
                              }
                            }}
                          />
                        </View>
                      </View>
                    </>
                  );
                }}
              />
            </View>
          </View>
        </>
      )}

      <ModalComopnent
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
              if (screen === 'Feed') {
                navigation.navigate('HReserveFeed', {
                  title: {
                    dataParams: dataParams,
                    roomData: items,
                    hotel: roomsPayload,
                  },
                });
              } else if (screen === 'Reserve') {
                navigation.navigate('ReserveHReserve', {
                  title: {
                    dataParams: dataParams,
                    roomData: items,
                    hotel: roomsPayload,
                  },
                });
              } else if (screen === 'MyActivity') {
                navigation.navigate('HReserveActivity', {
                  title: {
                    dataParams: dataParams,
                    roomData: items,
                    hotel: roomsPayload,
                  },
                });
              } else {
                navigation.navigate('HReserve', {
                  title: {
                    dataParams: dataParams,
                    roomData: items,
                    hotel: roomsPayload,
                  },
                });
              }

              setModalVisible(false);
            }}
          />
          <ButtonComponent
            title={t('common:doLogin')}
            style={[buttonStyles.bgBlue, buttonStyles.btnSm, buttonStyles.many]}
            textType={[buttonStyles.fontWhite, buttonStyles.font15]}
            onPress={() => {
              if (screen === 'Feed') {
                navigation.navigate('LoginFeed', {
                  nav: 'HDetail',
                  title: {
                    dataParams: dataParams,
                    roomData: items,
                    hotel: roomsPayload,
                  },
                });
              } else if (screen === 'Main') {
                navigation.navigate('Login', {
                  nav: 'HDetail',
                  title: {
                    dataParams: dataParams,
                    roomData: items,
                    hotel: roomsPayload,
                  },
                });
              } else if (screen === 'MyActivity') {
                navigation.navigate('LoginActivity', {
                  nav: 'HDetail',
                  title: {
                    dataParams: dataParams,
                    roomData: items,
                    hotel: roomsPayload,
                  },
                });
              }
              setModalVisible(false);
            }}
          />
        </View>
      </ModalComopnent>
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisiblePrice || roomInfoVisible}
        onRequestClose={() => {
          if (modalVisiblePrice) {
            setModalVisiblePrice(!modalVisiblePrice);
          } else {
            setRoomInfoVisible(!roomInfoVisible);
          }
        }}>
        <View
          style={{
            width: '100%',
            height: height,
            justifyContent: 'flex-end',
          }}>
          <View
            style={{
              width: '100%',
              backgroundColor: '#fff',
              height: height - 50,
              borderTopStartRadius: 20,
              borderTopEndRadius: 20,
            }}>
            {modalVisiblePrice ? (
              <RateDetails
                setModalVisiblePrice={setModalVisiblePrice}
                // rateDetail={items?.rates[0].rate_detail}
                rateDetail={resvData.rate_detail}
                setResvTF={setResvTF}
              />
            ) : roomInfoVisible ? (
              <RoomInfo setRoomInfoVisible={setRoomInfoVisible} info={items} />
            ) : null}
          </View>
        </View>
      </Modal>
    </>
  );
};

export default RenderRoomsNewDesign;
