import React, {useState} from 'react';
import {  View, SafeAreaView, TextInput, TouchableOpacity, ScrollView} from "react-native";
import Text from '../../components/Inc/TextComponent';//폰트 스타일 불러옴
import Header from '../../components/Inc/HeaderComponent';//Header component
import ButtonComponent from '../../components/Inc/ButtonComponent'; //Button component
import FullImg from '../../components/Inc/fullImgComponent';//이미지 full 스타일 불러옴
import ModalComponent from '../../components/Inc/Modal';
import Terms from '../../components/Inc/Terms';
import Private from '../../components/Inc/Private';

import commonStyles from '../../assets/styles/common';
import textStyles from '../../assets/styles/text';
import buttonStyles from '../../assets/styles/button';
import formStyles from '../../assets/styles/form';
import loginStyles from '../../assets/styles/login';
import layoutStyles from '../../assets/styles/layout';
const Module = ({ navigation, route }) => {
  const [checkState1, setCheckState1] = useState(false)
  const [checkState2, setCheckState2] = useState(false)
  const [modalVisible, setModalVisible] = useState(false);
  const [modalVisibleAlert, setModalVisibleAlert] = useState(false);
	const fnOpenModal = () => {
	  setModalVisible(true);
	};
	const fnOpenModalAlert = () => {
	  setModalVisibleAlert(true);
	};

  return (
    <SafeAreaView style={layoutStyles.container}>
      <Header title={`Module`} />
      <ScrollView style={[layoutStyles.centerPadding]}>
        {/*이미지full*프로필, 리스트 썸네일 등 */}
        <FullImg source={require('../../assets/img/img_profile.png')} />

        {/* input 관련 */}
        <View style={formStyles.inputBox}>
          <Text style={formStyles.comTextLabel}>아이디(이메일)</Text>
          <View style={[buttonStyles.wrap, buttonStyles.wrapSpace]}>
            <TextInput style={[formStyles.comTextInput,formStyles.wrapTextInputEmail]} placeholder={'@ 포함해서 입력해주세요.'} />
            <ButtonComponent style={[buttonStyles.lineBlue, loginStyles.btnSend]} title="중복체크" textType={[buttonStyles.fontBlue, loginStyles.btnSendTxt]} />
          </View>
          <TextInput style={[formStyles.comTextInput,formStyles.wrapTextInputEmail]} placeholder={'@ 포함해서 입력해주세요.'} />
          <Text style={[formStyles.textInputComment,textStyles.alertRed]}>* 이메일이 일치하지 않습니다.</Text>
        </View>
        {/* 버튼 관련 */}
        <View>
          <ButtonComponent 
            title='아이콘이 앞에 있는 유형' 
            style={buttonStyles.bgBlue} 
            textType={buttonStyles.fontWhite} 
            beforeIcon={require('../../assets/img/icon_search.png')} 
            beforeIconType={buttonStyles.iconSearch} 
            onPress={() => navigation.navigate('SearchHotel')} 
          />
          <ButtonComponent 
            title='아이콘이 뒤에 있는 유형' 
            style={buttonStyles.bgBlue} 
            textType={buttonStyles.fontWhite} 
            afterIcon={require('../../assets/img/icon_arrow_right_white.png')} 
            afterIconType={buttonStyles.iconArrow} 
            onPress={() => navigation.navigate('SearchHotel')} 
          />
          <ButtonComponent
            style={buttonStyles.bgBlue} 
            afterIcon={require('../../assets/img/icon_arrow_right_white.png')} 
            afterIconType={buttonStyles.iconArrow} 
            onPress={() => navigation.navigate('HList')}
          >
            <Text style={[buttonStyles.fontWhite]}>text component 사용하는 유형</Text>
          </ButtonComponent>
          <ButtonComponent onPress={() => navigation.navigate('NewPwOk')} style={[buttonStyles.bgBlue, loginStyles.btnMt15]} title="비밀번호 재설정" textType={[buttonStyles.fontWhite]} />
          <View style={[buttonStyles.wrap, buttonStyles.wrapSpace]}>
            <ButtonComponent onPress={() => navigation.navigate('Main')} style={[buttonStyles.lineBlue, buttonStyles.btnSm, buttonStyles.many]} title="홈으로" textType={[buttonStyles.fontBlue, buttonStyles.font15]}/>
            <ButtonComponent onPress={() => navigation.navigate('NewPw')} style={[buttonStyles.bgBlue, buttonStyles.btnSm, buttonStyles.many]} title="호텔예약" textType={[buttonStyles.fontWhite, buttonStyles.font15]}/>
          </View>
        </View>
        
        {/* 모달 관련 */}
        <ButtonComponent onPress={fnOpenModalAlert} style={[buttonStyles.bgBlue]} title="비밀번호 재설정" textType={[buttonStyles.fontWhite]} />
        <ModalComponent modalVisible={modalVisible} setModalVisible={setModalVisible}>
          <Terms />
        </ModalComponent>
        <ModalComponent modalVisible={modalVisibleAlert} setModalVisible={setModalVisibleAlert}>
          <Text style={commonStyles.modalText}>비밀번호 재설정이 완료되었습니다.</Text>
          <ButtonComponent style={[buttonStyles.bgBlue, buttonStyles.btnSm]} title="로그인" textType={[buttonStyles.fontWhite, buttonStyles.font15]} />
          <View style={[buttonStyles.wrap, buttonStyles.wrapSpace]}>
            <ButtonComponent style={[buttonStyles.lineBlue, buttonStyles.btnSm, buttonStyles.many]} title="홈으로" textType={[buttonStyles.fontBlue, buttonStyles.font15]}/>
            <ButtonComponent style={[buttonStyles.bgBlue, buttonStyles.btnSm, buttonStyles.many]} title="로그인" textType={[buttonStyles.fontWhite, buttonStyles.font15]}/>
          </View>
        </ModalComponent>

        {/* Carousel  */}
        <ButtonComponent onPress={() => navigation.navigate('Gallery')}><Text>시설이미지 테스트</Text></ButtonComponent>
      </ScrollView>

      <View style={[buttonStyles.wrap]}>
        <ButtonComponent style={[buttonStyles.bgBlack, buttonStyles.btnBdrNone, {width:'40%'}]} title="홈으로" textType={[buttonStyles.fontWhite]}/>
        <ButtonComponent style={[buttonStyles.bgBlue, buttonStyles.btnBdrNone, {width:'60%'}]} title="로그인" textType={[buttonStyles.fontWhite]}/>
      </View>
      <ButtonComponent onPress={() => navigation.navigate('JoinOk')} style={[buttonStyles.bgBlue, buttonStyles.btnBdrNone]} title="가입완료" textType={[buttonStyles.fontWhite]} />

    </SafeAreaView>

  );
};

export default Module;
