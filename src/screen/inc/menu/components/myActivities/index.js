import React, {useState} from 'react';
import {View, Text, TouchableOpacity, FlatList} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useSelector} from 'react-redux';
import menuStyles from '../../../../../assets/styles/menu'; //css
import {useNavigation} from '@react-navigation/native';
import {activityContent} from '../../utils';
import ModalComponent from '../../../../../components/Inc/Modal';
import ButtonComponent from '../../../../../components/Inc/ButtonComponent';
import buttonStyles from '../../../../../assets/styles/button';
import textStyles from '../../../../../assets/styles/text';
import FastImage from 'react-native-fast-image';

const MyActivities = () => {
  const [isVisible1, setIsVisible1] = useState(false);
  const {t} = useTranslation();
  const navigation = useNavigation();
  const {loginUser} = useSelector(state => state.user);
  const [modalVisible, setModalVisible] = useState(false);
  const [navScreen, setNavScreen] = useState('');

  const renderItem = ({item, index}) => {
    return (
      <>
        <TouchableOpacity
          onPress={() => {
            loginUser?.accessToken
              ? item?.nav
                ? navigation.navigate(item?.nav, {
                    title: item?.title,
                    screenNames: 'MenuScreen',
                  })
                : setIsVisible1(!isVisible1)
              : item?.subDrop
              ? setIsVisible1(!isVisible1)
              : (setModalVisible(!modalVisible), setNavScreen(item));
          }}
          style={[menuStyles.menuLink, index === 0 ? menuStyles.first : null]}>
          <View style={menuStyles.subMenu}>
            <Text style={menuStyles.menuText}>{item?.title}</Text>
            {item?.subDrop ? (
              <FastImage
                source={require('../../../../../assets/img/btn_arrow.png')}
                style={[
                  menuStyles.iconArrow,
                  isVisible1 && menuStyles.isActive,
                ]}
              />
            ) : null}
          </View>
        </TouchableOpacity>

        {item?.subDrop && isVisible1
          ? item?.subDrop.map(item => {
              return (
                <View style={menuStyles.depth3}>
                  <TouchableOpacity
                    onPress={() => {
                      loginUser?.accessToken
                        ? navigation.navigate(item?.nav, 'MenuScreen')
                        : (setModalVisible(!modalVisible), setNavScreen(item));
                    }}>
                    <Text style={menuStyles.depth2Text}>{item?.title}</Text>
                  </TouchableOpacity>
                </View>
              );
            })
          : null}
      </>
    );
  };
  return (
    <View>
      <Text style={menuStyles.Tit}>{t('common:myActivity')}</Text>
      <View style={menuStyles.menuBox}>
        <FlatList data={activityContent(t)} renderItem={renderItem} />
      </View>
      <ModalComponent
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}>
        <Text style={textStyles.modalText}>
          {navScreen?.title} {t('common:screenRequires')} {'\n'}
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
            onPress={() => setModalVisible(false)}
          />
          <ButtonComponent
            title={t('common:doLogin')}
            style={[buttonStyles.bgBlue, buttonStyles.btnSm, buttonStyles.many]}
            textType={[buttonStyles.fontWhite, buttonStyles.font15]}
            onPress={() =>
              navigation.navigate('Login', {
                nav: navScreen?.nav,
                title: navScreen?.title,
              })
            }
          />
        </View>
      </ModalComponent>
    </View>
  );
};

export default MyActivities;
