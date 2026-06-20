import React, {useState} from 'react';
import {
  View,
  TouchableOpacity,
  Modal,
  TouchableWithoutFeedback,
  StyleSheet,
} from 'react-native';
import {useTranslation} from 'react-i18next';

import layoutStyles from '../../assets/styles/layout'; //layout style
import reserveDtStyles from '../../assets/styles/reserveDetail'; //reserve style
import loginStyles from '../../assets/styles/login'; //login style
import textStyles from '../../assets/styles/text'; //text style
import formStyles from '../../assets/styles/form'; //form style
import buttonStyles from '../../assets/styles/button'; //button style

import Text from '../../components/Inc/TextComponent'; //text component
import ModalComponent from '../../components/Inc/Modal'; //Modal
import Terms from '../../components/Inc/Terms'; //Terms
import Private from '../../components/Inc/Private'; //Private
import MarketingAgree from '../../components/Inc/MarketingAgree';
import Checkbox from './Checkbox';
import ModalComponentsHeader from '../ModalComponentsHeader';

export default function Agree(props) {
  const {t} = useTranslation();

  const [modalVisible, setModalVisible] = useState(false);
  const [modalVisiblePrivate, setModalVisiblePrivate] = useState(false);
  const [modalVisibleMarketing, setModalVisibleMarketing] = useState(false);

  const fnOpenModal = () => {
    setModalVisible(true);
  };
  const fnOpenModalPrivate = () => {
    setModalVisiblePrivate(true);
  };
  const fnOpenModalMarketing = () => {
    setModalVisibleMarketing(true);
  };

  const fnCloseModal = () => {
    setModalVisiblePrivate(false),
      setModalVisible(false),
      setModalVisibleMarketing(false);
  };

  return (
    <>
      {/* Agreement check */}
      {props.allCheck === true && (
        <TouchableOpacity
          onPress={() => props.handleCheckAllClick()}
          style={[formStyles.allCheckWrap, reserveDtStyles.allCheckWrap]}>
          <Checkbox
            value={props.checkboxes.isCheckedAll}
            onValueChange={props.handleCheckAllClick}
            size={18}
            fillColor="#2c40ff"
            textStyle={buttonStyles.chkekboxLabel}
            text={t('common:everyOneAgress')}
          />
        </TouchableOpacity>
      )}
      <View style={formStyles.checkWrap}>
        <TouchableOpacity
          onPress={() => props.handleCheckboxClick('isCheckedOne')}
          style={[layoutStyles.flexRowStart, layoutStyles.flex1]}>
          <Checkbox
            value={props.checkboxes.isCheckedOne}
            onValueChange={() => props.handleCheckboxClick('isCheckedOne')}
            size={18}
            fillColor="#2c40ff"
            textStyle={buttonStyles.chkekboxLabel}
            text={t('common:acceptTheTermAndCondition')}
          />
          <Text style={textStyles.alertRedB}>({t('common:essential')})</Text>
        </TouchableOpacity>
        <TouchableOpacity style={loginStyles.btnDetail} onPress={fnOpenModal}>
          <Text style={loginStyles.btnDetailTxt}>{t('common:details')}</Text>
        </TouchableOpacity>
      </View>
      <View style={formStyles.checkWrap}>
        <TouchableOpacity
          onPress={() => props.handleCheckboxClick('isCheckedTwo')}
          style={[layoutStyles.flexRowStart]}>
          <Checkbox
            value={props.checkboxes.isCheckedTwo}
            onValueChange={() => props.handleCheckboxClick('isCheckedTwo')}
            size={18}
            fillColor="#2c40ff"
            textStyle={buttonStyles.chkekboxLabel}
            text={t('common:agreeToTermsAndCondition')}
          />
          <Text style={textStyles.alertRedB}>({t('common:essential')})</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={loginStyles.btnDetail}
          onPress={fnOpenModalPrivate}>
          <Text style={loginStyles.btnDetailTxt}>{t('common:details')}</Text>
        </TouchableOpacity>
      </View>
      {props.type === 'all' && (
        <View style={formStyles.checkWrap}>
          <TouchableOpacity
            onPress={() => props.handleCheckboxClick('isCheckedThree')}
            style={[layoutStyles.flexRowStart, layoutStyles.flex1]}>
            <Checkbox
              value={props.checkboxes.isCheckedThree}
              onValueChange={() => props.handleCheckboxClick('isCheckedThree')}
              size={18}
              fillColor="#2c40ff"
              textStyle={buttonStyles.chkekboxLabel}
              text={t('common:agreeToReceiveAdvertisiment')}
            />
            <Text style={buttonStyles.font13}>({t('common:select')})</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={loginStyles.btnDetail}
            onPress={fnOpenModalMarketing}>
            <Text style={loginStyles.btnDetailTxt}>{t('common:details')}</Text>
          </TouchableOpacity>
        </View>
      )}

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisiblePrivate || modalVisible || modalVisibleMarketing}>
        <View style={layoutStyles.modalMainView}>
          <TouchableWithoutFeedback onPress={fnCloseModal}>
            <View style={layoutStyles.flex1} />
          </TouchableWithoutFeedback>

          <View style={layoutStyles.termsModal}>
            <ModalComponentsHeader
              title={
                modalVisible
                  ? t('common:termsOfUse')
                  : modalVisiblePrivate
                  ? t('common:privacyPolicy')
                  : modalVisibleMarketing
                  ? t('common:MarketingPolicy')
                  : null
              }
              setModal={fnCloseModal}
            />
            {modalVisible ? (
              <Terms />
            ) : modalVisiblePrivate ? (
              <Private />
            ) : modalVisibleMarketing ? (
              <MarketingAgree />
            ) : null}
          </View>
        </View>
      </Modal>
    </>
  );
}
