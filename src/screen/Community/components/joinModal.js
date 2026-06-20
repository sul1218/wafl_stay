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

const JoinModal = ({setModalVisible}) => {
  const {insertId} = useSelector(state => state?.community);
  const {joinEventLoading} = useSelector(state => state.loadingStates);
  const {t} = useTranslation();
  return (
    <View style={styles.container}>
      <View style={styles.headerView}>
        <Text>{t('common:checkStatus')}</Text>
      </View>
      <View style={styles.availabiltyView}>
        {joinEventLoading ? (
          <ActivityIndicator size={'large'} color={'#0000FF'} />
        ) : (
          <Text
            style={{
              color: '#0000FF',
              fontSize: 16,
            }}>
            {insertId === 0
              ? t('common:alreadyJoinedEvent')
              : t('common:joinEventSuccessfully')}
          </Text>
        )}
      </View>
      <TouchableOpacity
        disabled={joinEventLoading ? true : false}
        onPress={() => setModalVisible(false)}
        style={styles.cancle}>
        <Text>{t('common:OK')}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default JoinModal;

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
