import * as React from 'react';
import {useRef, useState} from 'react';
import {
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Modal,
  View,
} from 'react-native';
import Text from './TextComponent';

const Dropdown = ({label, data, onSelect, ...props}) => {
  const DropdownButton = useRef();
  const [visible, setVisible] = useState(false);
  const [selected, setSelected] = useState();
  const [dropdownTop, setDropdownTop] = useState(0);
  const [dropdownLeft, setDropdownLeft] = useState(0);
  const [dropdownWidth, setDropdownWidth] = useState(0);

  const toggleDropdown = () => {
    visible ? setVisible(false) : openDropdown();
  };

  const openDropdown = () => {
    DropdownButton.current.measure((_fx, _fy, _w, h, _px, py) => {
      setDropdownTop(py + h - 6);
      setDropdownLeft(_px);
      setDropdownWidth(_w);
    });
    setVisible(true);
  };

  const onItemPress = item => {
    console.log(item);
    setSelected(item);
    onSelect(item);
    setVisible(false);
  };

  const renderItem = ({item}) => (
    <TouchableOpacity style={styles.item} onPress={() => onItemPress(item)}>
      {item?.label ? <Text>{item?.label}</Text> : <Text>{item?.code_nm}</Text>}
    </TouchableOpacity>
  );

  const renderDropdown = () => {
    return (
      <Modal visible={visible} transparent animationType="none">
        <TouchableOpacity
          style={styles.overlay}
          onPress={() => setVisible(false)}>
          <View
            style={[
              styles.dropdown,
              props.dropdownStyle,
              {width: dropdownWidth},
              {top: dropdownTop},
              {left: dropdownLeft},
            ]}>
            <FlatList
              data={data}
              renderItem={renderItem}
              keyExtractor={(item, index) => index.toString()}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    );
  };

  return (
    <TouchableOpacity
      ref={DropdownButton}
      style={[styles.button, props.style]}
      onPress={toggleDropdown}>
      {renderDropdown()}
      <Text style={[styles.buttonText, props.textStyle]}>
        {(!!selected && selected.label) || label}
      </Text>
      <View style={[styles.icon, props.iconStyle]} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 12,
    zIndex: 1,
  },
  buttonText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },
  icon: {
    width: 10,
    height: 10,
    borderStyle: 'solid',
    borderBottomWidth: 2,
    borderLeftWidth: 2,
    borderColor: '#222133',
    transform: [{rotate: '-45deg'}],
  },
  dropdown: {
    position: 'absolute',
    backgroundColor: '#f1f1f1',
    shadowColor: '#000',
    shadowRadius: 4,
    shadowOffset: {height: 4, width: 0},
    shadowOpacity: 0.5,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    paddingBottom: 6,
  },
  overlay: {
    width: '100%',
    // height: '100%',
  },
  item: {
    paddingHorizontal: 12,
    paddingVertical: 3,
  },
});

export default Dropdown;
