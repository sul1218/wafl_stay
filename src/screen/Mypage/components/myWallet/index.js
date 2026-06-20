import React, {useState} from 'react';
import {View, TouchableOpacity, TextInput} from 'react-native';
import {useTranslation} from 'react-i18next';
import commonStyles from '../../../../assets/styles/common';
import layoutStyles from '../../../../assets/styles/layout';
import buttonStyles from '../../../../assets/styles/button';
import formStyles from '../../../../assets/styles/form';
import textStyles from '../../../../assets/styles/text';
import myStyles from '../../../../assets/styles/mypage';
import Text from '../../../../components/Inc/TextComponent';
import ModalComponent from '../../../../components/Inc/Modal';
import ButtonComponent from '../../../../components/Inc/ButtonComponent';
import {months} from '../../utils';
import FastImage from 'react-native-fast-image';
import Clipboard from '@react-native-community/clipboard';

const MyWallet = () => {
  const {t} = useTranslation();
  const [modalVisible, setModalVisible] = useState(false);
  const [modalVisibleCode, setModalVisibleCode] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(t('common:all'));

  const fnOpenModal = () => {
    setModalVisible(true);
  };
  const fnOpenModalCode = () => {
    setModalVisibleCode(true);
  };

  const copyWalletAndCloseModal = () => {
    Clipboard.setString(
      'this is example copid text, define and set app deeplink',
    ); // This is example code, replace with copying wallet address

    setModalVisible(!modalVisible);
  };

  const renderHeader = () => {
    return (
      <>
        <View style={[myStyles.contWrap]}>
          <View style={[myStyles.topTxtWrap]}>
            <Text style={myStyles.topTxt}>{t('common:hold')} WAFL</Text>
            <Text style={myStyles.waflCnt}>10,000.102</Text>
            <Text style={myStyles.code}>
              0xC5603Cc01FF4f600566aba2A75e63C18ef8bf075
            </Text>
          </View>
          <View style={myStyles.topBtnWrap}>
            <TouchableOpacity
              style={myStyles.btnLineCopy}
              onPress={fnOpenModal}>
              <Text style={myStyles.btnLineCopyTxt}>
                {t('common:copyWallet')}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={fnOpenModalCode}>
              <FastImage
                source={require('../../../../assets/img/icon_qrcode.png')}
                style={myStyles.iconQr}
              />
            </TouchableOpacity>
          </View>
        </View>
        <View style={[layoutStyles.centerH, formStyles.inputBox]}>
          <Text style={[formStyles.comTextLabel, formStyles.comTextDateLabel]}>
            WAFL {t('common:useHistory')}
          </Text>
          <View style={[buttonStyles.roomButton]}>
            <ButtonComponent
              style={[buttonStyles.btnDatePick, buttonStyles.flex1]}
              afterIcon={require('../../../../assets/img/icon_calendar.png')}
              afterIconType={buttonStyles.btnDatePickIcon}>
              <Text style={buttonStyles.txt}>23.04.01</Text>
            </ButtonComponent>
            <Text style={buttonStyles.ico}>~</Text>
            <ButtonComponent
              style={[buttonStyles.btnDatePick, buttonStyles.flex1]}
              afterIcon={require('../../../../assets/img/icon_calendar.png')}
              afterIconType={buttonStyles.btnDatePickIcon}>
              <Text style={buttonStyles.txt}>23.05.01</Text>
            </ButtonComponent>
            <ButtonComponent
              title={t('common:serchBtn')}
              style={[buttonStyles.bgBlue, buttonStyles.btnDateCheck]}
              textType={[buttonStyles.fontWhite, buttonStyles.font15]}
            />
          </View>
          <View style={buttonStyles.dateSortWrap}>
            {months(t)?.map(item => {
              return (
                <TouchableOpacity
                  onPress={() => setSelectedMonth(item?.month)}
                  style={[
                    buttonStyles.dateSortItem,
                    selectedMonth === item?.month
                      ? buttonStyles.isSelected
                      : null,
                  ]}>
                  <Text
                    style={[
                      buttonStyles.dateSortItemTxt,
                      selectedMonth === item?.month
                        ? buttonStyles.isSelectedTxt
                        : null,
                    ]}>
                    {item?.month}{' '}
                    {item?.month === t('common:all') ? null : t('common:month')}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
        <View style={[layoutStyles.flexRowStart, myStyles.listTop]}>
          <Text style={[myStyles.walletTxt2, textStyles.bold]}>
            {t('common:total')}{' '}
            <Text style={[textStyles.blueBold]}>3{t('common:totalCases')}</Text>
          </Text>
          <View style={[layoutStyles.flexRowStart, layoutStyles.posRight]}>
            <TouchableOpacity>
              <Text style={[myStyles.walletTabTxt, myStyles.isSelectedTxt]}>
                {t('common:earn')}
              </Text>
            </TouchableOpacity>
            <View style={commonStyles.bar} />
            <TouchableOpacity>
              <Text style={myStyles.walletTabTxt}>{t('common:use')}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </>
    );
  };

  const renderItem = ({item}) => {
    return (
      <View style={[layoutStyles.flexRowStart, myStyles.walletItem]}>
        <View style={layoutStyles.tit}>
          <Text
            style={myStyles.walletTitle}
            numberOfLines={1}
            ellipsizeMode="tail">
            {`동영상 리뷰 리워드동영상 리뷰 리워드동영상 리뷰 리워드동영상 리뷰 리워드동영상 리뷰 리워드`}
          </Text>
          <Text style={myStyles.walletDate}>2023.03.01~2023.05.01</Text>
        </View>
        <View style={layoutStyles.posRight}>
          <Text
            style={myStyles.walletTitle}
            numberOfLines={1}
            ellipsizeMode="tail">
            + 100
          </Text>
          <Text style={[myStyles.walletTxt, layoutStyles.txtRight]}>
            {t('common:earn')}
          </Text>
        </View>
      </View>
    );
  };
  return (
    <View>
      {/* <FlatList
        data={{}}
        renderItem={renderItem}
        ListHeaderComponent={renderHeader()}
      /> */}
      <>
        <View style={[myStyles.contWrap]}>
          <View style={[myStyles.topTxtWrap]}>
            <Text style={myStyles.topTxt}>{t('common:hold')} WAFL</Text>
            <Text style={myStyles.waflCnt}>10,000.102</Text>
            <Text style={myStyles.code}>
              0xC5603Cc01FF4f600566aba2A75e63C18ef8bf075
            </Text>
          </View>
          <View style={myStyles.topBtnWrap}>
            <TouchableOpacity
              style={myStyles.btnLineCopy}
              onPress={fnOpenModal}>
              <Text style={myStyles.btnLineCopyTxt}>
                {t('common:copyWallet')}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={fnOpenModalCode}>
              <FastImage
                source={require('../../../../assets/img/icon_qrcode.png')}
                style={myStyles.iconQr}
              />
            </TouchableOpacity>
          </View>
        </View>
        <View style={[layoutStyles.centerPadding, formStyles.inputBox]}>
          <Text style={[formStyles.comTextLabel, formStyles.comTextDateLabel]}>
            WAFL {t('common:useHistory')}
          </Text>
          <View style={[buttonStyles.roomButton]}>
            <ButtonComponent
              style={[buttonStyles.btnDatePick, buttonStyles.flex1]}
              afterIcon={require('../../../../assets/img/icon_calendar.png')}
              afterIconType={buttonStyles.btnDatePickIcon}>
              <Text style={buttonStyles.txt}>23.04.01</Text>
            </ButtonComponent>
            <Text style={buttonStyles.ico}>~</Text>
            <ButtonComponent
              style={[buttonStyles.btnDatePick, buttonStyles.flex1]}
              afterIcon={require('../../../../assets/img/icon_calendar.png')}
              afterIconType={buttonStyles.btnDatePickIcon}>
              <Text style={buttonStyles.txt}>23.05.01</Text>
            </ButtonComponent>
            <ButtonComponent
              title={t('common:serchBtn')}
              style={[buttonStyles.bgBlue, buttonStyles.btnDateCheck]}
              textType={[buttonStyles.fontWhite, buttonStyles.font15]}
            />
          </View>
          <View style={buttonStyles.dateSortWrap}>
            {months(t)?.map(item => {
              return (
                <TouchableOpacity
                  onPress={() => setSelectedMonth(item?.month)}
                  style={[
                    buttonStyles.dateSortItem,
                    selectedMonth === item?.month
                      ? buttonStyles.isSelected
                      : null,
                  ]}>
                  <Text
                    style={[
                      buttonStyles.dateSortItemTxt,
                      selectedMonth === item?.month
                        ? buttonStyles.isSelectedTxt
                        : null,
                    ]}>
                    {item?.month}{' '}
                    {item?.month === t('common:all') ? null : t('common:month')}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
        <View style={[layoutStyles.flexRowStart, myStyles.listTop]}>
          <Text style={[myStyles.walletTxt2, textStyles.bold]}>
            {t('common:total')}{' '}
            <Text style={[textStyles.blueBold]}>3{t('common:totalCases')}</Text>
          </Text>
          <View style={[layoutStyles.flexRowStart, layoutStyles.posRight]}>
            <TouchableOpacity>
              <Text style={[myStyles.walletTabTxt, myStyles.isSelectedTxt]}>
                {t('common:earn')}
              </Text>
            </TouchableOpacity>
            <View style={commonStyles.bar} />
            <TouchableOpacity>
              <Text style={myStyles.walletTabTxt}>{t('common:use')}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </>
      <View style={[layoutStyles.flexRowStart, myStyles.walletItem]}>
        <View style={layoutStyles.flex1}>
          <Text
            style={myStyles.walletTitleTxt}
            numberOfLines={1}
            ellipsizeMode="tail">
            {`동영상 리뷰 리워드동영상 리뷰 리워드동영상 리뷰 리워드동영상 리뷰 리워드동영상 리뷰 리워드`}
          </Text>
          <Text style={myStyles.walletDate}>2023.03.01~2023.05.01</Text>
        </View>
        <View style={layoutStyles.posRight}>
          <Text
            style={myStyles.walletTitleTxt}
            numberOfLines={1}
            ellipsizeMode="tail">
            + 100
          </Text>
          <Text style={[myStyles.walletTxt, layoutStyles.txtRight]}>
            {t('common:earn')}
          </Text>
        </View>
      </View>

      {/*alert 알럿 */}
      <ModalComponent
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}>
        <View style={[layoutStyles.modalTitWrap, layoutStyles.modalTitCenter]}>
          <Text style={layoutStyles.modalTit}>{t('common:willCopy')}</Text>
        </View>
        <View style={[buttonStyles.wrap, buttonStyles.wrapSpace]}>
          <TextInput
            style={[formStyles.comTextInput, formStyles.comTextInputFlex]}
            value={'0xC5603Cc01FF4f600566'}
          />
          <ButtonComponent
            title={t('common:copy')}
            style={[buttonStyles.bgBlue, buttonStyles.btnDateCheck]}
            textType={[buttonStyles.fontWhite, buttonStyles.font15]}
            onPress={copyWalletAndCloseModal}
          />
        </View>
      </ModalComponent>
      {/*alert 알럿 */}
      <ModalComponent
        modalVisible={modalVisibleCode}
        setModalVisible={setModalVisibleCode}>
        <View style={[layoutStyles.modalTitWrap, layoutStyles.modalTitCenter]}>
          <Text style={layoutStyles.modalTit}>{t('common:qr')}</Text>
        </View>
        <FastImage
          source={require('../../../../assets/img/img_qrcode.png')}
          style={myStyles.imgQrCode}
        />
        <Text>{t('common:timeRemaining')} 02:10</Text>
      </ModalComponent>
    </View>
  );
};

export default MyWallet;
