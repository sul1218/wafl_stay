import React, {useState} from 'react';
import {View, SafeAreaView, TouchableOpacity, FlatList} from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {useDispatch, useSelector} from 'react-redux';
import layoutStyles from '../../assets/styles/layout';
import searchStyles from '../../assets/styles/search';
import buttonStyles from '../../assets/styles/button';
import Text from '../../components/Inc/TextComponent';
import Header from '../../components/Inc/HeaderComponent';
import ButtonComponent from '../../components/Inc/ButtonComponent';
import Dropdown from '../../components/Inc/Dropdown';
import {useNavigation} from '@react-navigation/native';
import {DataAges} from './enums';
import {
  addChild,
  addRooms,
  deleteChild,
  handleAdults,
  updateChildAge,
  compileRoomData,
  delRooms,
} from './utils';
import {hotelSearchCreators} from './redux/hotelSearch.action';
import ModalHeader from './components/modalHeader';
import {useTranslation} from 'react-i18next';
import {Var} from '../../assets/styles/var';
// 객실 인원 조회
const Room = props => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const {roomSearched, rooms} = useSelector(state => state?.hotelsList);
  const [roomsState, setRoomsState] = useState(roomSearched);
  const {t, i18n} = useTranslation();

  const renderItem = ({item, index}) => {
    return (
      <View style={[layoutStyles.roomView]}>
        <View style={{borderBottomWidth: 1, borderColor: '#D3D3D3'}}>
          <Text style={searchStyles.roomTit}>
            {t('common:guestroom')} {item?.roomNumber}
          </Text>
          {index !== 0 && index === roomsState?.length - 1 ? (
            <TouchableOpacity
              onPress={() => delRooms(item?.id, setRoomsState)}
              style={searchStyles.btnRoomDel}>
              <Text style={searchStyles.btnRoomDelTxt}>
                {t('common:deleteroom')}
              </Text>
            </TouchableOpacity>
          ) : null}

          <View style={searchStyles.itemWrap}>
            <Text style={searchStyles.itemTit}>{t('common:adult')}</Text>
            <View style={searchStyles.countWrap}>
              <TouchableOpacity
                disabled={item?.adult === 1 ? true : false}
                onPress={() =>
                  handleAdults({
                    id: item?.id,
                    type: '-',
                    setRoomsState: setRoomsState,
                  })
                }
                style={[
                  searchStyles.btnCount,
                  {
                    borderColor: item?.adult === 1 ? '#D3D3D3' : '#000',
                  },
                ]}>
                <Text
                  style={[
                    searchStyles.btnCountTxt,
                    {
                      color: item?.adult === 1 ? '#D3D3D3' : '#000',
                    },
                  ]}>
                  -
                </Text>
              </TouchableOpacity>
              <Text style={searchStyles.countTxt}>{item?.adult}</Text>
              <TouchableOpacity
                onPress={() =>
                  handleAdults({
                    id: item?.id,
                    type: '+',
                    setRoomsState: setRoomsState,
                  })
                }
                style={searchStyles.btnCount}>
                <Text style={searchStyles.btnCountTxt}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
          <View style={searchStyles.itemWrap}>
            <Text style={searchStyles.itemTit}>{t('common:child')}</Text>
            <View style={searchStyles.countWrap}>
              <TouchableOpacity
                disabled={item?.childs?.length === 0 ? true : false}
                onPress={() => deleteChild(item?.id, setRoomsState)}
                style={[
                  searchStyles.btnCount,
                  {
                    borderColor:
                      item?.childs?.length === 0 ? '#D3D3D3' : '#000',
                  },
                ]}>
                <Text
                  style={[
                    searchStyles.btnCountTxt,
                    {
                      color: item?.childs?.length === 0 ? '#D3D3D3' : '#000',
                    },
                  ]}>
                  -
                </Text>
              </TouchableOpacity>
              <Text style={searchStyles.countTxt}>{item?.childs?.length}</Text>
              <TouchableOpacity
                onPress={() => addChild(item?.id, setRoomsState)}
                style={searchStyles.btnCount}>
                <Text style={searchStyles.btnCountTxt}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
          <View style={searchStyles.itemWrap}>
            <FlatList
              data={item?.childs}
              renderItem={renderChilds}
              numColumns={2}
            />
          </View>
        </View>
        {roomsState.length === 5 || roomsState.length - 1 !== index ? null : (
          <TouchableOpacity
            onPress={() => {
              addRooms(roomsState, setRoomsState);
            }}
            style={{width: '100%', alignItems: 'center', marginTop: 10}}>
            <Text style={{color: Var.blue}}>{t('common:addroom')}</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  };

  const renderChilds = ({item}) => {
    let ages = DataAges(t);
    return (
      <View style={[buttonStyles.dropdownWrap, searchStyles.roomDropWrap]}>
        <Text style={buttonStyles.dropdownTit}>
          {t('common:child')} {item?.childNumber}
        </Text>
        <Dropdown
          label={`1${t('common:yearold')}`}
          data={ages}
          value={item?.age}
          onSelect={value =>
            updateChildAge(
              item?.roomId,
              item?.childNumber,
              value?.value,
              setRoomsState,
            )
          }
          style={searchStyles.roomDrop}
        />
      </View>
    );
  };
  return (
    <SafeAreaView style={layoutStyles.container}>
      <ModalHeader title={props?.title} setModal={props?.setModalVisible} />
      <View style={{marginBottom: 100}}>
        <FlatList data={roomsState} renderItem={renderItem} />
      </View>
      <View style={[buttonStyles.wrap, {position: 'absolute', bottom: 30}]}>
        <ButtonComponent
          style={[buttonStyles.bgBlue, {width: '80%', borderRadius: 8}]}
          title={t('common:applyRoom')}
          textType={buttonStyles.fontWhite}
          onPress={() => {
            props?.setModalVisible(false);
            props?.setFetchHotels
              ? props?.setFetchHotels(!props?.fetchHotels)
              : null;
            dispatch(hotelSearchCreators.roomsCondition(roomsState)); //rooms for calculations
            dispatch(
              hotelSearchCreators.roomsInfo(compileRoomData(roomsState)),
            ); //rooms to display
          }}
        />
      </View>
    </SafeAreaView>
  );
};
export default Room;
