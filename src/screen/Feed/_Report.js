import React, {useState} from 'react';
import { View, TextInput } from 'react-native';
import {useTranslation} from 'react-i18next';
import Text from '../../components/Inc/TextComponent';
import ButtonComponent from '../../components/Inc/ButtonComponent';
import Dropdown from '../../components/Inc/Dropdown';//select box
import ModalComponent from '../../components/Inc/Modal'; //Modal

import modalStyles from '../../assets/styles/modal';
import textStyles from '../../assets/styles/text'
import buttonStyles from '../../assets/styles/button';
import formStyles from '../../assets/styles/form';
import feedVStyles from '../../assets/styles/feedVideo';

const Report = () => {
  const {t, i18n} = useTranslation();
  const [selected, setSelected] = useState({});
  const data = [
    { label: t('common:select'), value: '0' },
  ];
  const [modalVisibleAlert, setmodalVisibleAlert] = useState(false);
  const fnOpenModalAlert = () => {
	  setmodalVisibleAlert(true);
	};
  
  return (
    <View>
      <Text style={modalStyles.bottomTitle}>{t('common:report')}</Text>
      <View style={[formStyles.inputBox, feedVStyles.inputBox]}>
        <View style={feedVStyles.reportFormWrap}>
          <Text style={[formStyles.comTextLabel, feedVStyles.roportLabel]}>{t('common:reporter')}</Text>
          <Text style={feedVStyles.reportId}>행복한 여행가</Text>
        </View>
        <View style={feedVStyles.reportFormWrap}>
          <Text style={[formStyles.comTextLabel, feedVStyles.roportLabel]}>{t('common:reportType')}</Text>
          <View style={[buttonStyles.dropdownWrap, feedVStyles.reportDrop]}>
            <Dropdown 
              label={t('common:select')} 
              data={data} 
              onSelect={setSelected} 
            />
          </View>
        </View>
        <Text style={[formStyles.comTextLabel, feedVStyles.roportLabel]}>{t('common:reasonReport')}</Text>
        <TextInput 
          style={[formStyles.comTextInput, formStyles.comTextInputLg]}
          placeholder={t('common:reasonReportTxt')}
          multiline={true}
        />
        <Text style={formStyles.lengthCount}>0 / 200</Text>
      </View>
      <View style={buttonStyles.wrap}>
        {/*button report*/}
        <ButtonComponent
          title={t('common:report')}
          style={[buttonStyles.bgBlue, buttonStyles.btnSm]}
          textType={[buttonStyles.fontWhite, buttonStyles.font15]}
          onPress={fnOpenModalAlert}
        />
      </View>

      {/*alert*/}
      <ModalComponent 
        modalVisible={modalVisibleAlert} 
        setModalVisible={setmodalVisibleAlert}
        modalAlign={modalStyles.bottom}
        modalType={modalStyles.bottomView}
      >
        <Text style={[textStyles.modalText, textStyles.modalTextNoneTit]}>
          {/*report finish*/}
          {t('common:reportEndTxt')}
          {/*roport coment erro
          {t('common:reportErrorTxt')}*/}
        </Text>
        <View style={[buttonStyles.wrap, buttonStyles.wrapSpace]}>
          {/*button ok*/}
          <ButtonComponent
            title={t('common:check')}
            style={[buttonStyles.bgBlue, buttonStyles.btnSm]}
            textType={[buttonStyles.fontWhite, buttonStyles.font15]}
          />
        </View>
      </ModalComponent>
    </View>
  );
}


export default Report;