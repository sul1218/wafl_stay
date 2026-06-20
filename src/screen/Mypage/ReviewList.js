import React, {useEffect, useState} from 'react';
import {
  View,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Platform,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import {useTranslation} from 'react-i18next';
import commonStyles from '../../assets/styles/common';
import layoutStyles from '../../assets/styles/layout';
import formStyles from '../../assets/styles/form';
import textStyles from '../../assets/styles/text';
import buttonStyles from '../../assets/styles/button';
import communityStyles from '../../assets/styles/community';
import myStyles from '../../assets/styles/mypage';
import Header from '../../components/Inc/HeaderComponent';
import Text from '../../components/Inc/TextComponent';
import ModalComponent from '../../components/Inc/Modal';
import ButtonComponent from '../../components/Inc/ButtonComponent';
import FastImage from 'react-native-fast-image';
import EmptyComponent from '../../components/Inc/EmptyComponent';
import {useDispatch, useSelector} from 'react-redux';
import {myPageCreators} from './redux/myPage.action';
import {cutStringAfterT} from '../../utils/functions';
import HotelListLoader from '../../components/skeltonLoaders/hotelListLoader';
const ReviewList = ({navigation, route}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const {t, i18n} = useTranslation();
  const dispatch = useDispatch();
  const selectedLanguageCode = i18n.language;
  const {userDetails} = useSelector(state => state.user);
  const {reviewsList} = useSelector(state => state.userPage);
  const {reviewLoading, deleteReviewLoading} = useSelector(
    state => state?.loadingStates,
  );
  const [reviewSeq, setReviewSeq] = useState();

  useEffect(() => {
    dispatch(
      myPageCreators.reviewsList({
        lang: selectedLanguageCode,
        user_seq: userDetails?.user_seq,
      }),
    );
  }, []);

  const fnOpenModal = seq => {
    setReviewSeq(seq);
    setModalVisible(true);
  };

  const deleteDispatch = () => {
    dispatch(
      myPageCreators.deleteReview({
        api_body: {review_seq: reviewSeq},
        user_seq: userDetails?.user_seq,
      }),
    );
    setModalVisible(false);
  };

  if (Platform.OS === 'android') {
    StatusBar.setBackgroundColor('#000');
    // StatusBar.setTranslucent(false);
    StatusBar.setBarStyle('light-content');
  }
  console.log('xx- route', route);
  const renderList = ({item, index}) => {
    console.log('item.average', item.average);
    return (
      <View style={[myStyles.walletItem]}>
        <View style={layoutStyles.flexRowCenter}>
          <Text style={communityStyles.title}>{item?.average}</Text>
          <Text style={[communityStyles.title, myStyles.noticeTitItem]}>
            {t('common:superBest')}
          </Text>
          <Text style={[myStyles.walletDateTxt, myStyles.noticeTitItem]}>
            {cutStringAfterT(item?.reg_date)}
          </Text>
          <View style={[layoutStyles.posRight, layoutStyles.flexRowSpace]}>
            <TouchableOpacity
              onPress={() => {
                dispatch(myPageCreators.reviewInfo(item?.review_seq));
                navigation.navigate(
                  route?.params === 'Reserve'
                    ? 'ReserveReviewModify'
                    : 'ReviewModify',
                );
              }}
              style={[
                myStyles.btnLineDel,
                myStyles.btnLineEdit,
                myStyles.btnEditReview,
              ]}>
              <FastImage
                source={require('../../assets/img/icon_edit_black.png')}
                style={myStyles.iconEditReview}
              />
              <Text style={myStyles.btnDelTxt}>{t('common:edit')}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => fnOpenModal(item?.review_seq)}
              style={[myStyles.btnLineDel, myStyles.btnLineEdit]}>
              <FastImage
                source={require('../../assets/img/icon_close.png')}
                style={myStyles.iconLineDel}
              />
              <Text style={myStyles.btnDelTxt}>{t('common:delete')}</Text>
            </TouchableOpacity>
          </View>
        </View>
        <Text
          style={myStyles.noticeTitle}
          numberOfLines={1}
          ellipsizeMode="tail">
          {selectedLanguageCode === 'en'
            ? item?.hotel_name_en
            : item?.hotel_name_kr}
        </Text>
        <Text style={[myStyles.noticeTitle, myStyles.noticeTxt]}>
          {item?.review}
        </Text>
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
      <View style={layoutStyles.container}>
        <Header title={t('common:reviewWrittenByMe')} />
        <ScrollView>
          <View style={layoutStyles.pageBottom}>
            <View style={[layoutStyles.paddingWrap]}>
              <Text
                style={[formStyles.comTextLabel, formStyles.comTextDateLabel]}>
                {t('common:dateReview')}
              </Text>
              <View style={[buttonStyles.wrap]}>
                <ButtonComponent
                  onPress={() => navigation.navigate('Date')}
                  style={[
                    buttonStyles.bgGray,
                    buttonStyles.btnDatePick,
                    buttonStyles.flex1,
                  ]}
                  afterIcon={require('../../assets/img/icon_calendar.png')}
                  afterIconType={buttonStyles.btnDatePickIcon}>
                  <Text style={buttonStyles.txt}>23.04.01</Text>
                </ButtonComponent>
                <Text style={buttonStyles.ico}>~</Text>
                <ButtonComponent
                  style={[buttonStyles.btnDatePick, buttonStyles.flex1]}
                  afterIcon={require('../../assets/img/icon_calendar.png')}
                  afterIconType={buttonStyles.btnDatePickIcon}>
                  <Text style={buttonStyles.txt}>23.05.01</Text>
                </ButtonComponent>
                <ButtonComponent
                  title={t('common:serchBtn')}
                  style={[buttonStyles.bgBlue, buttonStyles.btnDateCheck]}
                  textType={[buttonStyles.fontWhite, buttonStyles.font15]}
                />
              </View>
              <View style={buttonStyles.dateSortWrap}>
                <View
                  style={[buttonStyles.dateSortItem, buttonStyles.isSelected]}>
                  <Text
                    style={[
                      buttonStyles.dateSortItemTxt,
                      buttonStyles.isSelectedTxt,
                    ]}>
                    {t('common:all')}
                  </Text>
                </View>
                <View style={buttonStyles.dateSortItem}>
                  <Text style={buttonStyles.dateSortItemTxt}>
                    1{t('common:month')}
                  </Text>
                </View>
                <View style={buttonStyles.dateSortItem}>
                  <Text style={buttonStyles.dateSortItemTxt}>
                    3{t('common:month')}
                  </Text>
                </View>
                <View style={buttonStyles.dateSortItem}>
                  <Text style={buttonStyles.dateSortItemTxt}>
                    1{t('common:month')}
                  </Text>
                </View>
                <View style={buttonStyles.dateSortItem}>
                  <Text style={buttonStyles.dateSortItemTxt}>
                    3{t('common:month')}
                  </Text>
                </View>
              </View>
            </View>
            <View style={[layoutStyles.flexRowStart, myStyles.listTop]}>
              <Text style={[myStyles.walletTxt2, textStyles.bold]}>
                {t('common:total')}{' '}
                <Text style={[textStyles.blueBold]}>
                  3 {t('common:totalCases')}
                </Text>
              </Text>
              {/* <View style={[layoutStyles.flexRowStart, layoutStyles.posRight]}>
                <TouchableOpacity>
                  <Text style={[myStyles.walletTabTxt, myStyles.isSelectedTxt]}>
                    {t('common:recent')}
                  </Text>
                </TouchableOpacity>
                <View style={commonStyles.bar} />
                <TouchableOpacity>
                  <Text style={myStyles.walletTabTxt}>
                    {t('common:scoreOrder')}
                  </Text>
                </TouchableOpacity>
              </View> */}
            </View>
            {/* no data */}
            {/* <EmptyComponent>{t('common:noHistory')}</EmptyComponent> */}

            {/* data */}
            <View>
              <FlatList
                data={reviewLoading ? [] : reviewsList?.dataList}
                renderItem={renderList}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={
                  reviewLoading ? (
                    <HotelListLoader />
                  ) : (
                    <EmptyComponent childern={'No Reviews'} />
                  )
                }
              />
            </View>
            {/* Popup */}
            <ModalComponent
              modalVisible={modalVisible}
              setModalVisible={setModalVisible}>
              <Text style={textStyles.modalText}>
                {t('common:deleteReview')}
              </Text>
              <View style={[buttonStyles.wrap, buttonStyles.wrapSpace]}>
                <ButtonComponent
                  title={t('common:cancel')}
                  style={[
                    buttonStyles.lineBlack,
                    buttonStyles.btnSm,
                    buttonStyles.many,
                  ]}
                  textType={[buttonStyles.fontBlack, buttonStyles.font15]}
                  onPress={() => setModalVisible(!modalVisible)}
                />
                <ButtonComponent
                  title={
                    deleteReviewLoading ? (
                      <ActivityIndicator size={'small'} color={'#fff'} />
                    ) : (
                      t('common:delete')
                    )
                  }
                  onPress={() => deleteDispatch()}
                  style={[
                    buttonStyles.bgBlue,
                    buttonStyles.btnSm,
                    buttonStyles.many,
                  ]}
                  textType={[buttonStyles.fontWhite, buttonStyles.font15]}
                />
              </View>
            </ModalComponent>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};
export default ReviewList;
