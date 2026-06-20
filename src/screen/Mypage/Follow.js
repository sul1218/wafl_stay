import React, {useState, useRef} from 'react';
import {View, SafeAreaView, ScrollView, TouchableOpacity,StatusBar, Platform} from 'react-native';
import {useTranslation} from 'react-i18next';
import layoutStyles from '../../assets/styles/layout';
import buttonStyles from '../../assets/styles/button';
import menuStyles from '../../assets/styles/menu';
import textStyles from '../../assets/styles/text';
import myStyles from '../../assets/styles/mypage';

import Text from '../../components/Inc/TextComponent';
import MyHeader from './_header';
import ButtonComponent from '../../components/Inc/ButtonComponent';
import ModalComponent from '../../components/Inc/Modal'; //Modal
import FullImg from '../../components/Inc/fullImgComponent';
import ButtonTop from '../../components/Inc/ButtonTop';
import FastImage from 'react-native-fast-image';

const Follow = ({navigation, route}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const fnOpenModal = () => {
    setModalVisible(true);
  };
  const scrollRef = useRef(); // Create scrollRef constant
  const scrollTop = () => {
    scrollRef.current.scrollTo({
      x: 0, // Required
      y: 0, // Required
      animated: true,
    });
  };
  const {t, i18n} = useTranslation();

  if(Platform.OS === 'android'){
    StatusBar.setBackgroundColor("#000");
    // StatusBar.setTranslucent(false);
    StatusBar.setBarStyle("light-content");
  }

  return (
    <SafeAreaView style={[layoutStyles.container, layoutStyles.containerBlack]}>
      <StatusBar translucent={false} backgroundColor={"#000"} barStyle={"light-content"}/>
      <View style={layoutStyles.container}>
        <MyHeader />
        {/* <MyTab /> */}
        <View style={[layoutStyles.tab]}>
          {/* tab selected : add 'layoutStyles.isSelected, layoutStyles.isSelectedTxt' */}
          <TouchableOpacity
            onPress={() => navigation.navigate('Mypage')}
            style={[layoutStyles.link]}>
            <Text style={[layoutStyles.linkTxt]}>{t('common:feed')}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate('Follow')}
            style={[layoutStyles.link, layoutStyles.isSelected]}>
            <Text style={[layoutStyles.linkTxt, layoutStyles.isSelectedTxt]}>
              {t('common:waffler')}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate('Score')}
            style={[layoutStyles.link]}>
            <Text style={[layoutStyles.linkTxt]}>
              {t('common:activityIndex')}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate('Wallet')}
            style={[layoutStyles.link]}>
            <Text style={[layoutStyles.linkTxt]}>{t('common:wallet')}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate('MyMenu')}
            style={[layoutStyles.link]}>
            <Text style={[layoutStyles.linkTxt]}>{t('common:myPage')}</Text>
          </TouchableOpacity>
        </View>
        <ScrollView ref={scrollRef}>
          <View style={layoutStyles.pageBottom}>
            {/* data list */}
            <View style={[layoutStyles.centerPadding]}>
              <View
                style={[
                  buttonStyles.wrap,
                  buttonStyles.wrapSpace,
                  myStyles.btnWrap,
                ]}>
                <ButtonComponent
                  style={[
                    buttonStyles.bgBlue,
                    buttonStyles.btnXs,
                    buttonStyles.btn2,
                  ]}
                  title="팔로워 0"
                  textType={[buttonStyles.fontWhite, buttonStyles.font13]}
                />
                <ButtonComponent
                  style={[
                    buttonStyles.lineBlack,
                    buttonStyles.btnXs,
                    buttonStyles.btn2,
                  ]}
                  title="팔로잉 20"
                  textType={[buttonStyles.fontBlack, buttonStyles.font13]}
                />
              </View>
              {/* data */}
              <View style={[myStyles.listWrap]}>
                <View style={[layoutStyles.flexRowStart, myStyles.item]}>
                  <TouchableOpacity
                    style={[layoutStyles.flexRowStart]}
                    onPress={() => navigation.navigate('FollowDetail')}>
                    <FullImg
                      style={menuStyles.profileImgArea}
                      source={require('../../assets/img/img_profile1.png')}
                    />
                    <Text style={buttonStyles.font15}>
                      김와플{t('common:sir')}
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={myStyles.btnLineDel}
                    onPress={fnOpenModal}>
                    <FastImage
                      source={require('../../assets/img/icon_close.png')}
                      style={myStyles.iconLineDel}
                    />
                    <Text style={myStyles.btnDelTxt}>{t('common:delete')}</Text>
                  </TouchableOpacity>
                </View>
                <View style={[layoutStyles.flexRowStart, myStyles.item]}>
                  <TouchableOpacity
                    style={[layoutStyles.flexRowStart]}
                    onPress={() => navigation.navigate('FollowDetail')}>
                    <FullImg
                      style={menuStyles.profileImgArea}
                      source={require('../../assets/img/img_profile.png')}
                    />
                    <Text style={buttonStyles.font15}>
                      김와플{t('common:sir')}
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={myStyles.btnLineDel}>
                    <FastImage
                      source={require('../../assets/img/icon_close.png')}
                      style={myStyles.iconLineDel}
                    />
                    <Text style={myStyles.btnDelTxt}>{t('common:delete')}</Text>
                  </TouchableOpacity>
                </View>
              </View>
              {/* No Follwers */}
              {/* <View style={[layoutStyles.centerV,layoutStyles.noContWrap]}>
                <FastImage source={require('../../assets/img/img_noplan.png')} style={layoutStyles.noplanImg} />
                <Text style={[layoutStyles.commentTxt, myStyles.commentTxt]}>
                  {t('common:noFollowYou')}
                  {'\n'}
                  {t('common:increaseYourFollowers')}
                </Text>
                <ButtonComponent 
                  beforeIcon={ require('../../assets/img/icon_feed.png')}
                  beforeIconType={myStyles.iconFeed}
                  style={[buttonStyles.bgBlue, myStyles.btnUpload]} 
                  title={t('common:feedUpload')} textType={[buttonStyles.fontWhite]} 
                />
              </View> */}
              {/* No Followings */}
              {/* <View style={[layoutStyles.centerV,layoutStyles.noContWrap]}>
                <FastImage source={require('../../assets/img/img_noplan.png')} style={layoutStyles.noplanImg} />
                <Text style={[layoutStyles.commentTxt, myStyles.commentTxt]}>
                  {t('common:noFollowingYou')}
                  {'\n'}
                  {t('common:increaseYourFollowers')}
                </Text>
                <ButtonComponent 
                  style={[buttonStyles.bgBlue, myStyles.btnUpload]} 
                  title={t('common:goToFeed')} textType={[buttonStyles.fontWhite]} 
                />
              </View> */}
            </View>
          </View>
        </ScrollView>
      </View>
      {/*alert 알럿 */}
      <ModalComponent
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}>
        <Text style={textStyles.modalText}>
          {t('common:deleteFollower')}
          {'\n'}({t('common:alsoDeleted')})
        </Text>
        <View style={[buttonStyles.wrap, buttonStyles.wrapSpace]}>
          <ButtonComponent
            title={t('common:cancel')}
            style={[
              buttonStyles.lineBlue,
              buttonStyles.btnSm,
              buttonStyles.many,
            ]}
            textType={[buttonStyles.fontBlack, buttonStyles.font15]}
            onPress={() => setModalVisible(!modalVisible)}
          />
          <ButtonComponent
            title={t('common:delete')}
            style={[buttonStyles.bgBlue, buttonStyles.btnSm, buttonStyles.many]}
            textType={[buttonStyles.fontWhite, buttonStyles.font15]}
          />
        </View>
      </ModalComponent>
      {/*alert 알럿 */}
      <ModalComponent
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}>
        <Text style={textStyles.modalText}>
          {t('common:deleteFollowing')}
          {'\n'}({t('common:notAbleReceive')})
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
            title={t('common:delete')}
            style={[buttonStyles.bgBlue, buttonStyles.btnSm, buttonStyles.many]}
            textType={[buttonStyles.fontWhite, buttonStyles.font15]}
          />
        </View>
      </ModalComponent>
      <ButtonTop onPress={scrollTop} />
    </SafeAreaView>
  );
};
export default Follow;
