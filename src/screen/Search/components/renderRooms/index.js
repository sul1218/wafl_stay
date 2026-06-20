import React from 'react';
import {View, Text, TouchableOpacity, FlatList} from 'react-native';
import layoutStyles from '../../../../assets/styles/layout';
import searchStyles from '../../../../assets/styles/search';
import {DATA_AGES} from '../../enums';
import {
  updateChildAge,
  delRooms,
  handleAdults,
  deleteChild,
  addChild,
} from '../../utils';

const RenderRooms = ({item, setRooms}) => {
  const renderChilds = ({item}) => {
    return (
      <View style={[buttonStyles.dropdownWrap, searchStyles.roomDropWrap]}>
        <Text style={buttonStyles.dropdownTit}>아동 {item?.childNumber}</Text>
        <Dropdown
          label="만 1세"
          data={DATA_AGES}
          value={item?.age}
          onSelect={value =>
            updateChildAge(
              item?.roomId,
              item?.childNumber,
              value?.value,
              setRooms,
            )
          }
          style={searchStyles.roomDrop}
        />
      </View>
    );
  };
  return (
    <View
      style={[
        layoutStyles.roomView,
        {
          borderTopWidth: index === 0 ? 0 : 5,
          marginBottom: index === rooms?.length - 1 ? 150 : 0,
        },
      ]}>
      <Text style={searchStyles.roomTit}>객실 {item?.roomNumber}</Text>
      {index !== 0 && index === rooms?.length - 1 ? (
        <TouchableOpacity
          onPress={() => delRooms(item?.id)}
          style={searchStyles.btnRoomDel}>
          <Text style={searchStyles.btnRoomDelTxt}>객실삭제</Text>
        </TouchableOpacity>
      ) : null}

      <View style={searchStyles.itemWrap}>
        <Text style={searchStyles.itemTit}>성인</Text>
        <View style={searchStyles.countWrap}>
          <TouchableOpacity
            onPress={() => handleAdults({id: item?.id, type: '-', setRooms})}
            style={searchStyles.btnCount}>
            <Text style={searchStyles.btnCountTxt}>-</Text>
          </TouchableOpacity>
          <Text style={searchStyles.countTxt}>{item?.adults}</Text>
          <TouchableOpacity
            onPress={() => handleAdults({id: item?.id, type: '+', setRooms})}
            style={searchStyles.btnCount}>
            <Text style={searchStyles.btnCountTxt}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={searchStyles.itemWrap}>
        <Text style={searchStyles.itemTit}>아동</Text>
        <View style={searchStyles.countWrap}>
          <TouchableOpacity
            onPress={() => deleteChild(item?.id, setRooms)}
            style={searchStyles.btnCount}>
            <Text style={searchStyles.btnCountTxt}>-</Text>
          </TouchableOpacity>
          <Text style={searchStyles.countTxt}>{item?.childs?.length}</Text>
          <TouchableOpacity
            onPress={() => addChild(item?.id, setRooms)}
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
  );
};

export default RenderRooms;
