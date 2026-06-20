import React, {useState} from 'react';
import {useTranslation} from 'react-i18next';
import {View, TouchableOpacity} from 'react-native';
import layoutStyles from '../../../../../assets/styles/layout'; //css
import menuStyles from '../../../../../assets/styles/menu'; //css
import buttonStyles from '../../../../../assets/styles/button';
import textStyles from '../../../../../assets/styles/text';
import Text from '../../../../../components/Inc/TextComponent'; //폰트 스타일 불러옴
import FullImg from '../../../../../components/Inc/fullImgComponent'; //이미지 full 스타일 불러옴
import ModalComponent from '../../../../../components/Inc/Modal'; //모달 컴포넌트
import ButtonComponent from '../../../../../components/Inc/ButtonComponent'; //Button component
import commonStyles from '../../../../../assets/styles/common';
import FastImage from 'react-native-fast-image';

const MenuHeader = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const fnOpenModal = () => {
    setModalVisible(true);
  };
  const {t, i18n} = useTranslation();
  return (
    <View>
      <View style={menuStyles.top}>
        <View style={layoutStyles.centerPadding}>
          <TouchableOpacity style={menuStyles.btnClose}>
            <FastImage
              source={require('../../../../../assets/img/btn_close.png')}
              style={menuStyles.btnCloseIcon}
            />
          </TouchableOpacity>
          {/*로그인 전
          <Text style={menuStyles.topTit}>{`로그인해서
서비스를 이용해보세요~`}</Text>*/}
          {/*로그인 후*/}
          <View style={menuStyles.profile}>
            <FullImg
              style={menuStyles.profileImgArea}
              source={require('../../../../../assets/img/img_profile1.png')}
            />
            <View>
              <Text style={menuStyles.profileName}>김와플님</Text>
              <Text style={menuStyles.profileEail}>goodr00@naver.com</Text>
            </View>
          </View>
        </View>

        <View style={menuStyles.linkArea}>
          {/*로그인 전
          <TouchableOpacity style={menuStyles.link}>
            <FastImage source={require('../../assets/img/menu_login.png')} style={menuStyles.linkIcon}  />
            <Text style={menuStyles.linkText}>
              로그인
            </Text>
          </TouchableOpacity>
          <View style={menuStyles.linkDivision}></View>
          <TouchableOpacity style={menuStyles.link}>
            <FastImage  source={require('../../assets/img/menu_join.png')}  style={menuStyles.linkIcon} />
            <Text style={menuStyles.linkText}>
              회원가입
            </Text>
          </TouchableOpacity>*/}
          {/*로그인 후*/}
          <TouchableOpacity style={menuStyles.link}>
            <FastImage
              source={require('../../../../../assets/img/menu_push.png')}
              style={menuStyles.linkIcon}
            />
            <View style={[menuStyles.linkText, commonStyles.pushNum]}>
              <Text style={commonStyles.pushNumTxt}>5</Text>
            </View>
          </TouchableOpacity>
          <View style={menuStyles.linkDivision}></View>
          <TouchableOpacity style={menuStyles.link}>
            <FastImage
              source={require('../../../../../assets/img/menu_like.png')}
              style={menuStyles.linkIcon}
            />
            <Text style={menuStyles.linkText}>24</Text>
          </TouchableOpacity>
          <View style={menuStyles.linkDivision}></View>
          <TouchableOpacity style={menuStyles.link} onPress={fnOpenModal}>
            <FastImage
              source={require('../../../../../assets/img/menu_logout.png')}
              style={menuStyles.linkIcon}
            />
            <Text style={[menuStyles.linkText, menuStyles.logout]}>
              로그아웃
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <ModalComponent
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}>
        <Text style={textStyles.modalText}>로그아웃 하시겠습니까?</Text>
        <View style={[buttonStyles.wrap, buttonStyles.wrapSpace]}>
          <ButtonComponent
            title={t('common:cancel')}
            style={[
              buttonStyles.bgWhite,
              buttonStyles.btnSm,
              buttonStyles.many,
            ]}
            textType={[buttonStyles.fontBlack, buttonStyles.font15]}
            onPress={() => setModalVisible(!modalVisible)}
          />
          <ButtonComponent
            title="로그아웃"
            style={[buttonStyles.bgBlue, buttonStyles.btnSm, buttonStyles.many]}
            textType={[buttonStyles.fontWhite, buttonStyles.font15]}
          />
        </View>
      </ModalComponent>
    </View>
  );
};

export default MenuHeader;
