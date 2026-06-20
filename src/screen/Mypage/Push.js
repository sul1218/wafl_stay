import React, {useState} from 'react';
import {
  View,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  FlatList,
  StatusBar,
  Platform
} from 'react-native';
import {useTranslation} from 'react-i18next';
import commonStyles from '../../assets/styles/common';
import layoutStyles from '../../assets/styles/layout';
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
import {PushData} from '../main/enums';

const Push = ({navigation, route}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [pushId, setPushId] = useState(0);
  const [pushData, setPushData] = useState(PushData);
  const fnOpenModal = itemId => {
    setModalVisible(true);
    setPushId(itemId);
  };

  const {t, i18n} = useTranslation();
  const deleteItem = itemId => {
    setPushData(PushData => PushData.filter(item => item.id !== itemId));
    setModalVisible(false);
  };

  if(Platform.OS === 'android'){
    StatusBar.setBackgroundColor("#000");
    // StatusBar.setTranslucent(false);
    StatusBar.setBarStyle("light-content");
  }

  return (
    <SafeAreaView style={[layoutStyles.container, layoutStyles.containerBlack]}>
      <StatusBar translucent={false} backgroundColor={"#000"} barStyle={"light-content"}/>
      <View style={layoutStyles.container}>
        <Header title={t('common:notificationHistory')} />

        {/* data */}

        <View style={layoutStyles.pageBottom}>
          <View style={[communityStyles.listWrap]}>
            <FlatList
              data={pushData}
              renderItem={({item}) => {
                return (
                  <View style={[layoutStyles.flexRowStart2, myStyles.walletItem]}>
                    <View style={layoutStyles.flex1}>
                      <Text
                        style={myStyles.walletTitle}
                        numberOfLines={5}
                        ellipsizeMode="tail">
                        {item?.text}
                      </Text>
                      <Text style={myStyles.walletDate}>{item?.date}</Text>
                    </View>
                    <TouchableOpacity
                      onPress={() => fnOpenModal(item?.id)}
                      style={layoutStyles.posRight}>
                      <FastImage
                        source={require('../../assets/img/icon_close.png')}
                        style={myStyles.iconDel}
                      />
                    </TouchableOpacity>
                  </View>
                );
              }}
              ListEmptyComponent={
                <>
                  {/* no data */}
                  <EmptyComponent>
                    {t('common:noPushHistory')}
                  </EmptyComponent>
                </>
              }
            />
            {/* 
              <View style={[layoutStyles.flexRowStart2, myStyles.walletItem]}>
                <View style={layoutStyles.flex1}>
                  <Text
                    style={myStyles.walletTitle}
                    numberOfLines={1}
                    ellipsizeMode="tail">
                    Push 알림 내용이 나오는 영역Push이 나오는 영역오는 영역Push이
                    나오는 영역오는 영역Push이 나오는 영역오는 영역Push이 나오는
                    영역오는 영역Push이 나오는 영역
                  </Text>
                  <Text style={myStyles.walletDate}>2023.03.01~2023.05.01</Text>
                </View>
                <TouchableOpacity style={layoutStyles.posRight}>
                  <FastImage
                    source={require('../../assets/img/icon_close.png')}
                    style={myStyles.iconDel}
                  />
                </TouchableOpacity>
              </View> */}
          </View>
        </View>
      </View>
      {/* Popup */}
      <ModalComponent
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}>
        <Text style={textStyles.modalText}>{t('common:deletePush')}</Text>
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
            onPress={() => deleteItem(pushId)}
          />
        </View>
      </ModalComponent>
    </SafeAreaView>
  );
};
export default Push;
