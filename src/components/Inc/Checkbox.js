import React from 'react';
import {View, TouchableOpacity, Text, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';

const Checkbox = props => {
  return (
    <View style={styles.checkboxContainer}>
      <TouchableOpacity onPress={props.onValueChange} style={{left: 0}}>
        {props.type === 'radio' ? (
          <View
            style={[props.value ? styles.checkboxChecked : styles.radioBox]}>
            {props.value && (
              <Ionicons
                name={props.value ? 'radio-button-on' : 'radio-button-off'}
                size={props.size}
                color={props.fillColor}
              />
            )}
          </View>
        ) : (
          <>
            <View
              style={[props.value ? styles.checkboxChecked : styles.checkbox]}>
              {props.value && (
                <Icon
                  name={props.value ? 'check-box' : 'check-box-outline-blank'}
                  size={props.size}
                  color={props.fillColor}
                />
              )}
            </View>
          </>
        )}
      </TouchableOpacity>
      <Text style={props.textStyle}>{props.text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 10,
  },
  radioBox: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#000',
    marginRight: 5,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#000',
    marginRight: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    width: 22,
    height: 20,
    borderRadius: 4,
    marginRight: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
});

export default Checkbox;
