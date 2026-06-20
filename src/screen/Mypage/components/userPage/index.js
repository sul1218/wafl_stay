import React, {useState, useEffect} from 'react';
import {useTranslation} from 'react-i18next';
import {View, SafeAreaView, BackHandler} from 'react-native';
import layoutStyles from '../../../../assets/styles/layout';
import buttonStyles from '../../../../assets/styles/button';
import Text from '../../../../components/Inc/TextComponent';

import {useDispatch, useSelector} from 'react-redux';
import ButtonComponent from '../../../../components/Inc/ButtonComponent';

import ModalComponent from '../../../../components/Inc/Modal';
import textStyles from '../../../../assets/styles/text';
import {emptyFn} from '../../utils/index';
import MyHeader from '../../_header';
import MyFeeds from '../myFeeds';
import {myPageCreators} from '../../redux/myPage.action';
import {feedCreators} from '../../../Feed/redux/feed.action';
import UserHeader from '../../_userHeader';

const UserPage = ({navigation, route}) => {
  const tabToSelect = route?.params?.title;
  const {t, i18n} = useTranslation();
  const dispatch = useDispatch();
  const selectedLanguageCode = i18n.language;
  const {loginUser, userDetails} = useSelector(state => state.user);
  const [selectedTab, setSelectedTab] = useState(t('common:feed'));
  const [modalVisible, setModalVisible] = useState(false);
  const {feedFollow, feedFollower} = useSelector(state => state?.userPage);
  let screenNames = route?.params?.screenNames;
  let feedUpload = route?.params?.feedUpload;
  let user_seq = route?.params?.user_seq;
  let screen = route?.params?.route;
  useEffect(() => {
    loginUser?.accessToken ? setModalVisible(false) : setModalVisible(true);
  }, [loginUser]);
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      dispatch(
        feedCreators.feedYourList({
          data: {
            user_seq: user_seq ? user_seq : route?.params?.title?.user_seq,
            per_page: 10,
            curr_pgae: 1,
            sort_by: 'best',
          },
          lang: selectedLanguageCode,
        }),
      );
      dispatch(
        feedCreators.feedLinked({
          data: {
            user_seq: user_seq ? user_seq : route?.params?.title?.user_seq,
            per_page: 10,
            curr_pgae: 1,
            sort_by: 'best',
          },
          lang: selectedLanguageCode,
        }),
      );
    });

    return unsubscribe;
  }, [navigation]);
  return (
    <SafeAreaView style={layoutStyles.container}>
      <>
        <UserHeader screenNames={screenNames} user_seq={user_seq} />

        <MyFeeds
          feedUpload={feedUpload}
          user_seq={user_seq}
          screen={
            route?.params?.title?.screen ? route?.params?.title?.screen : screen
          }
        />
      </>
      <ModalComponent
        modalVisible={modalVisible}
        onClose={emptyFn}
        setModalVisible={setModalVisible}>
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
              setModalVisible(false);
            }}
          />
          <ButtonComponent
            title={t('common:doLogin')}
            style={[buttonStyles.bgBlue, buttonStyles.btnSm, buttonStyles.many]}
            textType={[buttonStyles.fontWhite, buttonStyles.font15]}
            onPress={() => {
              setModalVisible(false);
              screen === 'Feed'
                ? navigation.navigate('LoginFeed', {
                    nav: 'feedUserPage',
                    title: {user_seq: user_seq, screen: screen},
                  })
                : navigation.navigate('Login', {
                    nav: 'mainUserPage',
                    title: {user_seq: user_seq, screen: screen},
                  });
            }}
          />
        </View>
      </ModalComponent>
    </SafeAreaView>
  );
};
export default UserPage;
