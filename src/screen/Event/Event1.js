import React, {useEffect, useState} from 'react';
import {
  View,
  SafeAreaView,
  FlatList,
  StatusBar,
  Image,
  Dimensions,
  Platform,
  ActivityIndicator,
} from 'react-native';
import {useTranslation} from 'react-i18next';
import layoutStyles from '../../assets/styles/layout';
import communityStyles from '../../assets/styles/community';
import Header from '../../components/Inc/HeaderComponent';
import ImgEvent01 from '../../assets/img/main_event_01_p1.jpg';
import ImgEvent02 from '../../assets/img/main_event_01_p2.jpg';
import ImgEvent03 from '../../assets/img/main_event_01_p3.jpg';
import ImgEvent04 from '../../assets/img/main_event_01_p4.jpg';
import ImgEvent05 from '../../assets/img/main_event_01_p5.jpg';
import {useDispatch, useSelector} from 'react-redux';
import {mainPageCreators} from '../main/redux/mainPage.action';

const Event1 = ({navigation, route}) => {
  const {t, i18n} = useTranslation();
  const selectedLanguageCode = i18n.language;
  const dispatch = useDispatch();
  const {eventDetail} = useSelector(state => state.mainPage);
  const {eventDetailLoading} = useSelector(state => state?.loadingStates);
  const [modalVisibleShare, setmodalVisibleShare] = useState(false);
  const {width} = Dimensions.get('window');
  const ratio = 1.13;
  const style = {
    width,
    // resizeMode: 'stretch',
  };

  if (Platform.OS === 'android') {
    StatusBar.setBackgroundColor('#000');
    // StatusBar.setTranslucent(false);
    StatusBar.setBarStyle('light-content');
  }
  const getHeight = index => {
    return index === 0
      ? width * 1.2
      : index === 1
      ? width * 5
      : index === 2
      ? width * 3
      : index === 3
      ? width * 4
      : width * 1;
  };

  useEffect(() => {
    dispatch(
      mainPageCreators.eventDetail({
        id: route?.params,
        lang: selectedLanguageCode,
      }),
    );
  }, []);

  const renderEventDetail = ({item, index}) => {
    return (
      <View>
        <View
          style={{
            width: '100%',
            height: getHeight(index),

            position: 'absolute',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <ActivityIndicator size={'large'} color={'#fff'} />
        </View>
        <Image
          source={{uri: item?.img_url}}
          style={{
            width: '100%',
            height: getHeight(index),
          }}
        />
      </View>
    );
  };

  return (
    <SafeAreaView style={[layoutStyles.container, layoutStyles.containerBlack]}>
      <StatusBar
        translucent={false}
        backgroundColor={'#000'}
        barStyle={'light-content'}
      />
      <View style={layoutStyles.containerBlack}>
        <Header title={t('common:event')} />

        <View style={communityStyles.imgWrap}>
          <FlatList
            data={eventDetail?.fileList}
            showsVerticalScrollIndicator={false}
            renderItem={renderEventDetail}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};
export default Event1;
