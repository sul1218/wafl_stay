import React, {useState} from 'react';
import {
  View,
  TextInput,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Platform,
  Alert,
} from 'react-native';
import layoutStyles from '../../assets/styles/layout';
import formStyles from '../../assets/styles/form';
import buttonStyles from '../../assets/styles/button';
import textStyles from '../../assets/styles/text';
import myStyles from '../../assets/styles/mypage';
import Header from '../../components/Inc/HeaderComponent';
import Text from '../../components/Inc/TextComponent';
import ModalComponent from '../../components/Inc/Modal';
import ButtonComponent from '../../components/Inc/ButtonComponent';
import Agree from '../../components/Inc/AgreeComponent'; //Agree
import {useTranslation} from 'react-i18next';
import {useSelector, useDispatch} from 'react-redux';
import {BASE_URL} from '../../config';
import qs from 'qs';
import axios from 'axios';
import {resetAllPersistedStates} from '../../utils/resetPersistedStates';
import {useNavigation} from '@react-navigation/native';

const Leave = ({route}) => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const {t} = useTranslation();
  const {loginUser, userDetails} = useSelector(state => state.user);
  const [modalVisible, setModalVisible] = useState(false);
  const [UserSecessionReason, setUserSecessionReason] = useState('');
  const [checkboxes, setCheckboxes] = useState({
    isCheckedAll: false,
    isCheckedOne: false,
    isCheckedTwo: false,
    isCheckedThree: false,
  });
  const handleCheckAllClick = () => {
    const {isCheckedAll} = checkboxes;
    const updatedCheckboxes = {
      ...checkboxes,
      isCheckedAll: !isCheckedAll,
      isCheckedOne: !isCheckedAll,
      isCheckedTwo: !isCheckedAll,
      isCheckedThree: !isCheckedAll,
    };
    setCheckboxes(updatedCheckboxes);
  };

  const handleCheckboxClick = checkboxName => {
    setCheckboxes(prevCheckboxes => ({
      ...prevCheckboxes,
      [checkboxName]: !prevCheckboxes[checkboxName],
    }));
  };
  const fnOpenModal = () => {
    console.log(checkboxes);

    if (UserSecessionReason === '') {
      AlertWindow(
        t('common:reasonWithdrawal'),
        t('common:reasonWithdrawalBody'),
      );
      return false;
    }
    if (
      checkboxes.isCheckedOne === false ||
      checkboxes.isCheckedTwo === false
    ) {
      AlertWindow(
        t('common:reasonWithdrawalCheckBox'),
        t('common:reasonWithdrawalCheckBoxBody'),
      );
      return false;
    }

    Alert.alert(
      // 말그대로 Alert를 띄운다
      t('common:Withdrawal'), // 첫번째 text: 타이틀 제목
      t('common:WithdrawalBody'), // 두번째 text: 그 밑에 작은 제목
      [
        // 버튼 배열
        {
          text: t('common:No'), // 버튼 제목
          onPress: () => console.log('아니라는데'), //onPress 이벤트시 콘솔창에 로그를 찍는다
          style: 'cancel',
        },
        {text: t('common:Yes'), onPress: () => fnDelete()}, //버튼 제목
        // 이벤트 발생시 로그를 찍는다
      ],
      {cancelable: false},
    );
  };

  if (Platform.OS === 'android') {
    StatusBar.setBackgroundColor('#000');
    // StatusBar.setTranslucent(false);
    StatusBar.setBarStyle('light-content');
  }

  //delete
  const fnDelete = () => {
    let data = qs.stringify({
      user_seq: userDetails?.user_seq,
      user_secession_reason: UserSecessionReason,
    });

    let config = {
      method: 'delete',
      maxBodyLength: Infinity,
      url: `${BASE_URL}/user/delete`,
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        Authorization: `Bearer ${loginUser.accessToken}`,
      },
      data: data,
    };

    axios
      .request(config)
      .then(response => {
        const {messageCode, messageString, data} = response.data;
        console.log(response.data);
        if (messageCode === 200 && messageString === 'SUCCESS') {
          console.log(data);
          setModalVisible(true);
        }
      })
      .catch(error => {
        console.log(error);
      });
  };

  const AlertWindow = (title, contents) => {
    Alert.alert(
      title,
      contents,
      [
        {
          text: 'ok',
          onPress: () => {},
          style: 'cancel',
        },
      ],
      {
        cancelable: false,
      },
    );
  };
  console.log('userDetails :', userDetails);

  return (
    <SafeAreaView style={[layoutStyles.container, layoutStyles.containerBlack]}>
      <StatusBar
        translucent={false}
        backgroundColor={'#000'}
        barStyle={'light-content'}
      />
      <View style={layoutStyles.container}>
        <Header title={t('common:leave')} />
        <ScrollView>
          <View style={layoutStyles.centerPadding}>
            <View style={formStyles.inputBox}>
              <Text style={formStyles.comTextLabel}>{t('common:emailId')}</Text>
              <Text
                style={[
                  formStyles.comTextLabel,
                  textStyles.blue,
                  layoutStyles.mgTop10,
                ]}>
                {userDetails?.user_email}
              </Text>
            </View>

            <View style={formStyles.inputBox}>
              <Text style={formStyles.comTextLabel}>
                {t('common:reasonForLeave')}
              </Text>
              <View style={layoutStyles.mgTop10}>
                <TextInput
                  editable
                  multiline={true}
                  numberOfLines={4}
                  placeholder={t('common:enterLeaveReason')}
                  style={formStyles.comTextInputLg}
                  onChangeText={setUserSecessionReason}
                  value={UserSecessionReason}
                />
              </View>
              <Text style={formStyles.comTextInputCnt}>
                {UserSecessionReason?.length} / 200
              </Text>
            </View>
            <Text style={[formStyles.textInputComment, textStyles.blue]}>
              {t('common:noticeLeave')}
            </Text>
            <View style={[myStyles.agreeWrap]}>
              {/* Agreement check */}
              <Agree
                handleCheckboxClick={index => handleCheckboxClick(index)}
                handleCheckAllClick={handleCheckAllClick}
                checkboxes={checkboxes}
              />
            </View>
          </View>
          {/* Leave Ok */}
          <ModalComponent
            modalVisible={modalVisible}
            setModalVisible={setModalVisible}>
            <Text style={textStyles.modalText}>
              {t('common:leaveCompleted')}
              {'\n'}
              {t('common:thankUse')}
            </Text>
            <ButtonComponent
              onPress={() => {
                resetAllPersistedStates(dispatch, navigation);
                setModalVisible(false);
              }}
              title={t('common:check')}
              style={[
                buttonStyles.bgBlue,
                buttonStyles.btnSm,
                myStyles.btnCouponModal,
              ]}
              textType={[buttonStyles.fontWhite, buttonStyles.font15]}
            />
          </ModalComponent>
        </ScrollView>
        <ButtonComponent
          onPress={fnOpenModal}
          title={t('common:leave')}
          style={[buttonStyles.bgBlue, buttonStyles.btnBdrNone]}
          textType={[buttonStyles.fontWhite]}
        />
      </View>
    </SafeAreaView>
  );
};
export default Leave;
