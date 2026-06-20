import React, {useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {
  View,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Platform,
  Dimensions,
} from 'react-native';
import layoutStyles from '../../assets/styles/layout';
import commonStyles from '../../assets/styles/common';
import communityStyles from '../../assets/styles/community';
import modalStyles from '../../assets/styles/modal';

import Text from '../../components/Inc/TextComponent';
import Header from '../../components/Inc/HeaderComponent';
import Share from '../Feed/_Share';
import ModalComopnent from '../../components/Inc/Modal';
import FastImage from 'react-native-fast-image';
import {useDispatch, useSelector} from 'react-redux';
import {communityCreators} from './redux/community.action';
import {cutStringAfterT} from '../../utils/functions';
import FullImgUri from '../../components/Inc/fullImgURIComponent'; //thumnail
import RenderHTML from 'react-native-render-html';

const MagazineDetail = ({navigation, route}) => {
  const {t, i18n} = useTranslation();
  const idx = route?.params;
  const dispatch = useDispatch();
  const [modalVisibleShare, setmodalVisibleShare] = useState(false);
  const {magazineDetail} = useSelector(state => state?.community);
  const {noticeListLoading} = useSelector(state => state?.loadingStates);
  const screenWidth = Dimensions.get('screen').width;

  const fnOpenModalShare = () => {
    setmodalVisibleShare(true);
  };
  console.log('xxx--->>>magazineDetail', magazineDetail);

  const data = magazineDetail?.boardData[0];
  const thumbNail = magazineDetail?.thumbnailList[0];
  if (Platform.OS === 'android') {
    StatusBar.setBackgroundColor('#000');
    // StatusBar.setTranslucent(false);
    StatusBar.setBarStyle('light-content');
  }

  useEffect(() => {
    dispatch(communityCreators.magazineDetail({idx: idx}));
  }, []);

  return (
    <SafeAreaView style={[layoutStyles.container, layoutStyles.containerBlack]}>
      <StatusBar
        translucent={false}
        backgroundColor={'#000'}
        barStyle={'light-content'}
      />
      <View style={layoutStyles.container}>
        <Header title={t('common:magazine')} />
        <ScrollView>
          <View>
            <View style={communityStyles.topWrap}>
              <View style={layoutStyles.flexRowStart}>
                <Text style={[communityStyles.title, layoutStyles.flex1]}>
                  {data?.title}
                </Text>
                <TouchableOpacity onPress={fnOpenModalShare}>
                  <FastImage
                    source={require('../../assets/img/icon_share.png')}
                    style={communityStyles.iconBtnShare}
                  />
                </TouchableOpacity>
              </View>
              <Text style={communityStyles.date}>
                {cutStringAfterT(data?.reg_dtm)}
              </Text>
            </View>
            <View style={communityStyles.imgWrap}>
              <FullImgUri
                source={thumbNail?.img_url}
                style={[commonStyles.imgResize, {aspectRatio: 1.75}]}
              />
            </View>
            <View style={{width: '90%', alignSelf: 'center', marginTop: 10}}>
              <RenderHTML
                contentWidth={screenWidth}
                source={{html: data?.content}}
              />
            </View>
          </View>
          {/*share*/}
          <ModalComopnent
            modalVisible={modalVisibleShare}
            setModalVisible={setmodalVisibleShare}
            modalAlign={modalStyles.bottom}
            modalType={modalStyles.bottomView}>
            <Share
              magazine={idx}
              thumbNail={thumbNail}
              setmodalVisibleShare={setmodalVisibleShare}
            />
          </ModalComopnent>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};
export default MagazineDetail;
