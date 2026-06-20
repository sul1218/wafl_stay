import React from 'react';
import {useTranslation} from 'react-i18next';
import {
  View,
  Text,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import {useSelector} from 'react-redux';

const EmailModal = ({setModalVisible}) => {
  const {duplicateId} = useSelector(state => state.join);
  const {checkingEmailLoader} = useSelector(state => state.loadingStates);
  const {t} = useTranslation();
  return (
    <View style={styles.container}>
      <View style={styles.headerView}>
        <Text>{t('common:emailAvailability')}</Text>
      </View>
      <View style={styles.availabiltyView}>
        {checkingEmailLoader ? (
          <ActivityIndicator size={'small'} color={'#0000FF'} />
        ) : (
          <Text
            style={{
              color: duplicateId === 200 ? '#0000FF' : '#FF0000',
              fontSize: 16,
            }}>
            {duplicateId === 200
              ? t('common:EmailAvailable')
              : duplicateId === 409
              ? t('common:EmailAlreadyUsed')
              : null}
          </Text>
        )}
      </View>
      <TouchableOpacity
        disabled={checkingEmailLoader ? true : false}
        onPress={() => setModalVisible(false)}
        style={styles.cancle}>
        <Text>{t('common:OK')}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default EmailModal;

const styles = StyleSheet.create({
  container: {width: '90%', height: 150, justifyContent: 'space-between'},
  headerView: {
    width: '100%',
    borderBottomWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 10,
  },
  availabiltyView: {alignItems: 'center', justifyContent: 'center'},
  cancle: {
    width: '100%',
    borderTopWidth: 1,
    alignItems: 'center',
    paddingTop: 10,
  },
});
