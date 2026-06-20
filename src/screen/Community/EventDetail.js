import React, {useEffect, useState} from 'react';
import {
  View,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Platform,
} from 'react-native';
import {useTranslation} from 'react-i18next';
import layoutStyles from '../../assets/styles/layout';
import communityStyles from '../../assets/styles/community';
import buttonStyles from '../../assets/styles/button';
import modalStyles from '../../assets/styles/modal';

import Text from '../../components/Inc/TextComponent';
import Header from '../../components/Inc/HeaderComponent';
import ButtonComponent from '../../components/Inc/ButtonComponent'; //button component
import ModalComopnent from '../../components/Inc/Modal';
import Share from '../Feed/_Share';
import FastImage from 'react-native-fast-image';
import {mainPageCreators} from '../main/redux/mainPage.action';
import {useDispatch, useSelector} from 'react-redux';
import RenderHTML from 'react-native-render-html';
import HotelDetailLoader from '../../components/skeltonLoaders/hotelDetailLoader';
import {communityCreators} from './redux/community.action';
import ModalComponent from '../../components/Inc/Modal';
import JoinModal from './components/joinModal';

const EventDetail = ({navigation, route}) => {
  const {t, i18n} = useTranslation();
  const selectedLanguageCode = i18n.language;
  const dispatch = useDispatch();
  const {eventDetail} = useSelector(state => state.mainPage);
  const {userDetails} = useSelector(state => state.user);
  const {eventDetailLoading} = useSelector(state => state?.loadingStates);
  const [modalVisibleShare, setmodalVisibleShare] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const fnOpenModalShare = () => {
    setmodalVisibleShare(true);
  };
  const data = eventDetail?.boardData[0];
  const thumbNail = eventDetail?.thumbnailList[0];

  useEffect(() => {
    dispatch(
      mainPageCreators.eventDetail({
        id: route?.params,
        lang: selectedLanguageCode,
      }),
    );
  }, [route?.params]);

  const isDateNotGone = inputDate => {
    // Parse the input date string into a Date object
    const inputDateObj = new Date(inputDate);

    // Get the current date
    const currentDate = new Date();

    // Compare the input date with the current date
    if (inputDateObj > currentDate) {
      // The input date is in the future, so it has not gone yet
      return true;
    } else {
      // The input date is in the past or today, so it has gone
      return false;
    }
  };

  const eventCheck = () => {
    dispatch(
      communityCreators.joinEvent({
        lang: selectedLanguageCode,
        api_body: {
          board_idx: route?.params,
          user_seq: userDetails?.user_seq,
        },
      }),
    );
    setModalVisible(true);
  };

  if (Platform.OS === 'android') {
    StatusBar.setBackgroundColor('#000');
    // StatusBar.setTranslucent(false);
    StatusBar.setBarStyle('light-content');
  }
  return (
    <SafeAreaView style={[layoutStyles.container, layoutStyles.containerBlack]}>
      <StatusBar
        translucent={false}
        backgroundColor={'#000'}
        barStyle={'light-content'}
      />
      <View style={layoutStyles.container}>
        <Header title={t('common:event')} />
        <ScrollView>
          {eventDetailLoading ? (
            <HotelDetailLoader />
          ) : (
            <View>
              <View style={communityStyles.topWrap}>
                <View style={layoutStyles.flexRowStart}>
                  <Text style={[communityStyles.title, layoutStyles.flex1]}>
                    {data?.title}
                    {data?.title_sub}
                  </Text>
                  <TouchableOpacity onPress={fnOpenModalShare}>
                    <FastImage
                      source={require('../../assets/img/icon_share.png')}
                      style={communityStyles.iconBtnShare}
                    />
                  </TouchableOpacity>
                </View>
                <Text style={communityStyles.date}>
                  {data?.stdate} ~ {data?.eddate}
                </Text>
              </View>
              <View
                style={[layoutStyles.boardTop24, layoutStyles.centerPadding]}>
                <RenderHTML
                  contentWidth={'100%'}
                  source={{html: data.content}}
                />
              </View>
              {/* <View style={communityStyles.imgWrap}>
    <FastImage
      style={[commonStyles.imgResize, {aspectRatio: 1.75}]}
      source={{uri:thumbNail?.}}
    />
  </View> */}
            </View>
          )}
        </ScrollView>
        {/*share*/}
        <ModalComopnent
          modalVisible={modalVisibleShare}
          setModalVisible={setmodalVisibleShare}
          modalAlign={modalStyles.bottom}
          modalType={modalStyles.bottomView}>
          <Share />
        </ModalComopnent>
        <ModalComponent
          modalVisible={modalVisible}
          setModalVisible={setModalVisible}
          onClose={() => setModalVisible(false)}>
          <JoinModal setModalVisible={setModalVisible} />
        </ModalComponent>
        {!isDateNotGone(data?.eddate) ? null : (
          <ButtonComponent
            onPress={() => eventCheck()}
            title={t('common:joinEvent')}
            style={[buttonStyles.bgBlue, buttonStyles.btnBdrNone]}
            textType={[buttonStyles.fontWhite]}
          />
        )}
      </View>
    </SafeAreaView>
  );
};
export default EventDetail;
