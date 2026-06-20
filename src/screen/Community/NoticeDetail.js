import React, {useEffect, useState} from 'react';
import {
  View,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Platform,
} from 'react-native';
import {useTranslation} from 'react-i18next';
import layoutStyles from '../../assets/styles/layout';
import communityStyles from '../../assets/styles/community';
import Text from '../../components/Inc/TextComponent';
import Header from '../../components/Inc/HeaderComponent';
import {useDispatch, useSelector} from 'react-redux';
import {communityCreators} from './redux/community.action';
import {cutStringAfterT} from '../../utils/functions';
import NewsLoader from '../../components/skeltonLoaders/newsLoader';

const NoticeDetail = ({navigation, route}) => {
  const {t, i18n} = useTranslation();
  const selectedLanguageCode = i18n.language;
  const dispach = useDispatch();

  const {noticeDetail} = useSelector(state => state?.community);
  const {noticeDetailLoading} = useSelector(state => state?.loadingStates);

  const Detail = noticeDetail?.data?.boardData[0];
  if (Platform.OS === 'android') {
    StatusBar.setBackgroundColor('#000');
    // StatusBar.setTranslucent(false);
    StatusBar.setBarStyle('light-content');
  }

  useEffect(() => {
    dispach(
      communityCreators.noticeDetail({
        lang: selectedLanguageCode,
        idx: route.params?.idx,
      }),
    );
  }, []);

  return (
    <SafeAreaView style={[layoutStyles.container, layoutStyles.containerBlack]}>
      <StatusBar
        translucent={false}
        backgroundColor={'#000'}
        barStyle={'light-content'}
      />
      <View style={layoutStyles.container}>
        <Header title={t('common:notice')} />
        {noticeDetailLoading ? (
          <NewsLoader />
        ) : (
          <ScrollView>
            <View style={layoutStyles.pageBottom}>
              <View style={communityStyles.topWrap}>
                <Text style={communityStyles.title}>{Detail?.title}</Text>
                <Text style={communityStyles.date}>
                  {cutStringAfterT(Detail?.reg_dtm)}
                </Text>
              </View>
              <View style={communityStyles.contWrap}>
                <Text style={communityStyles.detailTxt}>{Detail?.content}</Text>
                {/* <Text style={communityStyles.detailTxt}>
                  그 동안 고객님들의 성원에 감사드리며, 와플스테이2.0의 서비스를
                  시작하게 되었습니다. 다양한 이벤트와 고객님에게 드릴 수 있는
                  혜택을 준비하고 있습니다. 곧 좋은 소식으로 찾아 뵙겠습니다.
                </Text>
                <Text style={communityStyles.detailTxt}>
                  이용 중 불편한 사항은 저희 고객센터(1533-7901)로 언제든지
                  연락주세요~
                </Text> */}
              </View>
            </View>
          </ScrollView>
        )}
      </View>
    </SafeAreaView>
  );
};
export default NoticeDetail;
