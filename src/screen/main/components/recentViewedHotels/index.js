import React, {useState} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import mainStyles from '../../../../assets/styles/main';
import buttonStyles from '../../../../assets/styles/button';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import {useSelector, useDispatch} from 'react-redux';
import FastImage from 'react-native-fast-image';
import AntDesign from 'react-native-vector-icons/FontAwesome';
import {mainPageCreators} from '../../redux/mainPage.action';
import ModalComponent from '../../../../components/Inc/Modal'; //Modal
import ButtonComponent from '../../../../components/Inc/ButtonComponent';
import textStyles from '../../../../assets/styles/text';

const RecentViewedHotels = ({hotel}) => {
  const {t, i18n} = useTranslation();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const {loginUser} = useSelector(state => state.user);
  const [modalVisible, setModalVisible] = useState(false);
  const selectedLanguageCode = i18n.language;
  const onLiked = id => {
    dispatch(
      mainPageCreators.favourHotel({hotel_id: id, lang: selectedLanguageCode}),
    );
  };

  return (
    <>
      {/* Main New design */}
      <View style={[mainStyles.recentItem]}>
        <TouchableOpacity
          onPress={() =>
            navigation.navigate('HDetail', {
              hotel_id: hotel?.hotel_id,
              screen: 'Main',
            })
          }>
          <FastImage
            source={{uri: hotel?.hotel_thumb}}
            style={mainStyles.recentThumb}
          />
          <View style={mainStyles.btnWrap}>
            <View style={mainStyles.starRate}>
              <FastImage
                source={require('../../../../assets/img/icon_star_blue.png')}
                style={mainStyles.iconStarRate}
              />
              <Text style={mainStyles.starRateTxt}>5</Text>
            </View>
            <TouchableOpacity
              style={[mainStyles.btnLike]}
              onPress={() =>
                loginUser?.accessToken
                  ? onLiked(hotel?.hotel_id)
                  : setModalVisible(true)
              }>
              {hotel?.this_favor ? (
                <AntDesign name="heart" size={30} color="#2c40ff" />
              ) : (
                <AntDesign name="heart-o" size={30} color="#fff" />
              )}
            </TouchableOpacity>
          </View>
          <View style={mainStyles.recentInfo}>
            <Text
              style={mainStyles.recentName}
              numberOfLines={1}
              ellipsizeMode="tail">
              {hotel?.hotel_name}
            </Text>
            <View style={mainStyles.recentCntWrap}>
              <View style={mainStyles.recentCnt}>
                <FastImage
                  source={require('../../../../assets/img/icon_star_yellow.png')}
                  style={mainStyles.iconRecentCnt}
                />
                <FastImage
                  source={require('../../../../assets/img/icon_star_yellow.png')}
                  style={mainStyles.iconRecentCnt}
                />
                <FastImage
                  source={require('../../../../assets/img/icon_star_yellow.png')}
                  style={mainStyles.iconRecentCnt}
                />
                <FastImage
                  source={require('../../../../assets/img/icon_star_yellow.png')}
                  style={mainStyles.iconRecentCnt}
                />
                <FastImage
                  source={require('../../../../assets/img/icon_star_yellow.png')}
                  style={mainStyles.iconRecentCnt}
                />
                <Text style={mainStyles.recentCntTxt}>{hotel?.hotel_star}</Text>
              </View>
            </View>
            {/* <Text style={mainStyles.recentPrice}>
              {hotel?.hotel_day_amt} {t('common:currency')}
            </Text> */}
          </View>
        </TouchableOpacity>
        <ModalComponent
          modalVisible={modalVisible}
          setModalVisible={setModalVisible}>
          <Text style={textStyles.modalText}>
            {t('common:thisActionRequiredLogin')}
            {'\n'}
            {t('common:wouldYouWantToLogin')}
          </Text>
          <View style={[buttonStyles.roomButton, buttonStyles.wrapSpace]}>
            <ButtonComponent
              title={t('common:close')}
              style={[
                buttonStyles.bgWhite,
                buttonStyles.btnSm,
                buttonStyles.many,
              ]}
              textType={[buttonStyles.fontBlack, buttonStyles.font15]}
              onPress={() => {
                setModalVisible(false);
              }}
            />
            <ButtonComponent
              title={t('common:doLogin')}
              style={[
                buttonStyles.bgBlue,
                buttonStyles.btnSm,
                buttonStyles.many,
              ]}
              textType={[buttonStyles.fontWhite, buttonStyles.font15]}
              onPress={() => {
                navigation.navigate('Login'), setModalVisible(false);
              }}
            />
          </View>
        </ModalComponent>
      </View>
      {/* <View style={[mainStyles.recentItem]}>
        <TouchableOpacity
          onPress={() =>
            navigation.navigate('HDetail', {
              hotel_id: hotel?.hotel_id,
              screen: 'Main',
            })
          }>
          <FastImage
            source={{uri: hotel?.hotel_thumb}}
            style={mainStyles.recentThumb}
          />
          <TouchableOpacity
            style={buttonStyles.btnLike}
            onPress={() =>
              loginUser?.accessToken
                ? onLiked(hotel?.hotel_id)
                : setModalVisible(true)
            }>
            {hotel?.this_favor ? (
              <AntDesign name="heart" size={30} color="#2c40ff" />
            ) : (
              <AntDesign name="heart-o" size={30} color="#fff" />
            )}
          </TouchableOpacity>
          <View style={mainStyles.recentInfo}>
            <Text
              style={mainStyles.recentName}
              numberOfLines={1}
              ellipsizeMode="tail">
              {hotel?.hotel_name}
            </Text>
            <Text style={mainStyles.recentPrice}>
              {hotel?.hotel_day_amt} {t('common:currency')}
            </Text>
            <View style={mainStyles.recentCntWrap}>
              <View style={mainStyles.recentCnt}>
                <FastImage
                  source={require('../../../../assets/img/icon_star.png')}
                  style={mainStyles.iconRecentCnt}
                />
                <Text style={mainStyles.recentCntTxt}>{hotel?.hotel_star}</Text>
              </View>
              <View style={mainStyles.recentCnt}>
                <FastImage
                  source={require('../../../../assets/img/icon_thumb_white.png')}
                  style={mainStyles.iconRecentCnt}
                />
                <Text style={mainStyles.recentCntTxt}>{hotel?.hotel_asse}</Text>
              </View>
            </View>
          </View>
        </TouchableOpacity>
        <ModalComponent
          modalVisible={modalVisible}
          setModalVisible={setModalVisible}>
          <Text style={textStyles.modalText}>
            {t('common:thisActionRequiredLogin')}
            {'\n'}
            {t('common:wouldYouWantToLogin')}
          </Text>
          <View style={[buttonStyles.roomButton, buttonStyles.wrapSpace]}>
            <ButtonComponent
              title={t('common:close')}
              style={[
                buttonStyles.bgWhite,
                buttonStyles.btnSm,
                buttonStyles.many,
              ]}
              textType={[buttonStyles.fontBlack, buttonStyles.font15]}
              onPress={() => {
                setModalVisible(false);
              }}
            />
            <ButtonComponent
              title={t('common:doLogin')}
              style={[buttonStyles.bgBlue, buttonStyles.btnSm, buttonStyles.many]}
              textType={[buttonStyles.fontWhite, buttonStyles.font15]}
              onPress={() => {
                navigation.navigate('Login'), setModalVisible(false);
              }}
            />
          </View>
        </ModalComponent>
      </View> */}
    </>
  );
};

export default RecentViewedHotels;
