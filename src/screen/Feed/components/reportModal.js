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

const ReportModal = ({setModalVisible}) => {
  const {duplicateId} = useSelector(state => state.join);
  const {commentReportLoading} = useSelector(state => state?.loadingStates);

  const {feedCommentReport} = useSelector(state => state.feedStates);
  const {t} = useTranslation();
  return (
    <View style={styles.container}>
      <View style={styles.headerView}>
        <Text>{t('common:reportingComment')}</Text>
      </View>
      <View style={styles.availabiltyView}>
        {commentReportLoading ? (
          <ActivityIndicator size={'small'} color={'#0000FF'} />
        ) : (
          <Text
            style={{
              color: '#FF0000',
              fontSize: 16,
            }}>
            {feedCommentReport?.report_seq === 0
              ? t('common:reportSuccessfull')
              : t('common:postReported')}
          </Text>
        )}
      </View>
      <TouchableOpacity
        disabled={commentReportLoading ? true : false}
        onPress={() => setModalVisible(false)}
        style={styles.cancle}>
        <Text>{t('common:OK')}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ReportModal;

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
