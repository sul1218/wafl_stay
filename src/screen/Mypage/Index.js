import React, {useState, useEffect, useRef} from 'react';
import {useTranslation} from 'react-i18next';
import {
  View,
  SafeAreaView,
  BackHandler,
  StatusBar,
  Platform,
  ScrollView,
} from 'react-native';
import layoutStyles from '../../assets/styles/layout';
import buttonStyles from '../../assets/styles/button';
import myStyles from '../../assets/styles/mypage';
import ButtonTop from '../../components/Inc/ButtonTop';
import SubTabs from '../../components/Inc/subTabs';
import Text from '../../components/Inc/TextComponent';
import MyHeader from './_header';
import {useDispatch, useSelector} from 'react-redux';
import ButtonComponent from '../../components/Inc/ButtonComponent';
import MyFeeds from './components/myFeeds';
import MyPage from './components/myPage';
import {tabs} from './utils';
import MyWallet from './components/myWallet';
import MyScore from './components/myScore';
import MyFollow from './components/myFollow';
import ModalComponent from '../../components/Inc/Modal';
import textStyles from '../../assets/styles/text';
import {myPageCreators} from './redux/myPage.action';
import HeaderComponent from '../../components/Inc/HeaderComponent';

const Mypage = ({navigation, route}) => {
  const tabToSelect = route?.params?.title;
  const {t, i18n} = useTranslation();
  const dispatch = useDispatch();
  const selectedLanguageCode = i18n.language;
  const {loginUser} = useSelector(state => state.user);
  const [selectedTab, setSelectedTab] = useState(t('common:feed'));
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    tabToSelect ? setSelectedTab(tabToSelect) : null;
  }, []);

  const scrollRef = useRef(null);

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => true,
    );
    return () => backHandler.remove();
  }, []);

  useEffect(() => {
    loginUser?.accessToken ? setModalVisible(false) : setModalVisible(true);
  }, [loginUser]);
  useEffect(() => {
    dispatch(
      myPageCreators.feedFollowList({
        lang: selectedLanguageCode,
      }),
    );
    dispatch(
      myPageCreators.feedFollowerList({
        lang: selectedLanguageCode,
      }),
    );
  }, []);
  let screenNames = route?.params?.screenNames;
  if (Platform.OS === 'android') {
    StatusBar.setBackgroundColor('#000');
    // StatusBar.setTranslucent(false);
    StatusBar.setBarStyle('light-content');
  }

  const scrollTop = () => {
    scrollRef.current
      ? scrollRef.current.scrollTo({x: 0, y: 0, animated: true})
      : null;
  };

  return (
    <SafeAreaView style={[layoutStyles.container, layoutStyles.containerBlack]}>
      <StatusBar
        translucent={false}
        backgroundColor={'#000'}
        barStyle={'light-content'}
      />
      <HeaderComponent
        title={t('common:wafflePage')}
        headerStyle={myStyles.header}
        route={route?.screenNames === 'MenuScreen' ? 'MenuScreen' : 'Tab1'}
      />
      <ScrollView
        ref={scrollRef}
        showsVerticalScrollIndicator={false}
        style={layoutStyles.container}
        stickyHeaderIndices={[1]}>
        <MyHeader screenNames={screenNames} />
        <SubTabs
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
          tab={tabs(t)}
        />
        {selectedTab === t('common:feed') ? (
          <MyFeeds checkCondition={true} screen={'MyActivity'} />
        ) : selectedTab === t('common:myPage') ? (
          <MyPage />
        ) : selectedTab === t('common:wallet') ? (
          <MyWallet />
        ) : selectedTab === t('common:activityIndex') ? (
          <MyScore />
        ) : selectedTab === t('common:waffler') ? (
          <MyFollow />
        ) : null}
        <ButtonTop onPress={scrollTop} />
      </ScrollView>
      <ModalComponent
        modalVisible={modalVisible}
        onClose={() => navigation.navigate('Tab1')}
        setModalVisible={setModalVisible}
        notClosing={true}>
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
              navigation.navigate('Tab1');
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
    </SafeAreaView>
  );
};
export default Mypage;
