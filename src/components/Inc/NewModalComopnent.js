import React, {useState, useRef, useEffect} from 'react';
import {
  Modal,
  StyleSheet,
  Pressable,
  View,
  TouchableWithoutFeedback,
} from 'react-native';
import layoutStyles from '../../assets/styles/layout';
import modalStyles from '../../assets/styles/modal';
import {useNavigation} from '@react-navigation/native';
import FastImage from 'react-native-fast-image';

export const NewModalComopnent = ({
  modalVisible,
  setModalVisible,
  children,
  onClose,
  ...props
}) => {
  const navigation = useNavigation();
  const modalRef = useRef(null);

  const handleClickOutside = () => {
    if (onClose) {
      onClose();
    }
  };

  return (
    modalVisible && (
      <Modal
        animationType="fade" /* slide, fade, none */
        transparent={true}
        visible={modalVisible}
        style={modalStyles.modalContainer}
        onRequestClose={() => {
          setModalVisible(!modalVisible);
        }}>
        <TouchableWithoutFeedback onPress={handleClickOutside}>
          <View style={[layoutStyles.centerV, props.modalAlign]}>
            <View style={[styles.view, props.modalType]}>
              <TouchableWithoutFeedback>
                <View style={styles.content} ref={modalRef}>
                  {children}
                </View>
              </TouchableWithoutFeedback>
            </View>
            <View style={styles.bg}></View>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    )
  );
};
const styles = StyleSheet.create({
  view: {
    minWidth: '90%',
    width: '90%',
    maxHeight: '80%',
    margin: 20,
    backgroundColor: '#fff',
    borderRadius: 16,
    paddingVertical: 30,
    paddingHorizontal: 18,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    zIndex: 10,
    position: 'relative',
  },
  content: {
    maxHeight: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnClose: {
    position: 'absolute',
    right: 8,
    top: 0,
    padding: 5,
  },
  btnCloseSize: {
    width: 16,
    resizeMode: 'contain',
  },
  bg: {
    backgroundColor: '#000',
    opacity: 0.7,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    left: 0,
    top: 0,
    width: '100%',
    height: '100%',
    zIndex: 9,
  },
});
