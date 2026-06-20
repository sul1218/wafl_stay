import React, {useState} from 'react';
import {TouchableOpacity, View, Alert} from 'react-native';
import Text from '../../components/Inc/TextComponent';
import {useTranslation} from 'react-i18next';
import modalStyles from '../../assets/styles/modal';
import feedVStyles from '../../assets/styles/feedVideo';
import FastImage from 'react-native-fast-image';
import {useDispatch, useSelector} from 'react-redux';
import ModalComponent from '../../components/Inc/Modal';
import textStyles from '../../assets/styles/text';
import buttonStyles from '../../assets/styles/button';
import ButtonComponent from '../../components/Inc/ButtonComponent';
import {useNavigation} from '@react-navigation/native';

const ReviewMenu = ({
  setmodalVisible,
  setCommentModify,
  setCommentDelete,
  commentUserSeq,
  report,
  userSeq,
  setModalVisibleReport,
}) => {
  const navigation = useNavigation();

  const {loginUser} = useSelector(state => state.user);
  const {t} = useTranslation();
  const [modalVisible, setModalVisible] = useState(false);
  const [modalVisible2, setModalVisible2] = useState(false);
  const [title, setTitle] = useState('');

  const openModal = str => {
    if (str === 'updateComment' || str === 'deleteCommet') {
      if (commentUserSeq === userSeq) {
        setModalVisible(!modalVisible);
        setTitle(str);
      } else {
        Alert.alert(t('common:editText'));
      }
    } else {
      setModalVisible(!modalVisible);
      setTitle(str);
    }
  };

  const _Delete = () => {
    setmodalVisible(false);
    setCommentDelete(true);
  };

  const _Modify = () => {
    setmodalVisible(false);
    setCommentModify(true);
  };

  const _Report = () => {
    setmodalVisible(false);
    report();
    setModalVisibleReport(true);
  };

  return (
    <View style={[feedVStyles.reviewMenuContainer]}>
      <Text style={modalStyles.bottomTitle}>{t('common:comment')}</Text>
      <View style={feedVStyles.reviewMenu}>
        {/*button edit*/}
        <TouchableOpacity
          style={feedVStyles.reviewMenuBtn}
          onPress={() =>
            loginUser.accessToken
              ? openModal('updateComment')
              : setModalVisible2(true)
          }>
          <View style={feedVStyles.reviewMenuIcon}>
            <FastImage
              source={require('../../assets/img/icon_edit.png')}
              style={feedVStyles.iconEdit}
            />
          </View>
          <Text>{t('common:edit')}</Text>
        </TouchableOpacity>
        {/*button delete*/}
        <TouchableOpacity
          style={feedVStyles.reviewMenuBtn}
          onPress={() =>
            loginUser.accessToken
              ? openModal('deleteCommet')
              : setModalVisible2(true)
          }>
          <View style={feedVStyles.reviewMenuIcon}>
            <FastImage
              source={require('../../assets/img/icon_del.png')}
              style={feedVStyles.icondel}
            />
          </View>
          <Text>{t('common:delete')}</Text>
        </TouchableOpacity>
        {/*button report*/}

        {commentUserSeq !== userSeq ? (
          <TouchableOpacity
            style={feedVStyles.reviewMenuBtn}
            onPress={() => openModal('commenterCommter')}>
            <View style={feedVStyles.reviewMenuIcon}>
              <FastImage
                source={require('../../assets/img/icon_report.png')}
                style={feedVStyles.iconReport}
              />
            </View>
            <Text>{t('common:reporting')}</Text>
          </TouchableOpacity>
        ) : null}
      </View>

      <ModalComponent
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}
        onClose={() => setModalVisible(false)}
        closeNav={'Tab1'}>
        <Text style={textStyles.modalText}>{t(`common:${title}`)}</Text>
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
              setModalVisible(!modalVisible);
            }}
          />
          <ButtonComponent
            title={t('common:Confirm')}
            style={[buttonStyles.bgBlue, buttonStyles.btnSm, buttonStyles.many]}
            textType={[buttonStyles.fontWhite, buttonStyles.font15]}
            onPress={() => {
              if (title === 'updateComment') {
                _Modify();
              } else if (title === 'deleteCommet') {
                _Delete();
              } else if (title === 'commenterCommter') {
                _Report();
              } else {
                setModalVisible(false);
              }
            }}
          />
        </View>
      </ModalComponent>

      <ModalComponent
        modalVisible={modalVisible2}
        setModalVisible={setModalVisible2}
        closeNav={'Tab1'}>
        <Text style={textStyles.modalText}>
          {t('common:tabRequires')} {'\n'}
          {t('common:wouldYouWantLogin')}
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
              setModalVisible2(false);
            }}
          />
          <ButtonComponent
            title={t('common:doLogin')}
            style={[buttonStyles.bgBlue, buttonStyles.btnSm, buttonStyles.many]}
            textType={[buttonStyles.fontWhite, buttonStyles.font15]}
            onPress={() =>
              navigation.navigate('Tab1', {
                screen: 'Login',
                params: {nav: 'Tab5'},
              })
            }
          />
        </View>
      </ModalComponent>
    </View>
  );
};

export default ReviewMenu;
