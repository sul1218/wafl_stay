import React, {useState} from 'react';
import {View, SafeAreaView, ScrollView, TouchableOpacity,StatusBar, Platform} from 'react-native';
import {useTranslation} from 'react-i18next';
import commonStyles from '../../assets/styles/common';
import layoutStyles from '../../assets/styles/layout';
import textStyles from '../../assets/styles/text';
import formStyles from '../../assets/styles/form';
import buttonStyles from '../../assets/styles/button';
import communityStyles from '../../assets/styles/community';
import myStyles from '../../assets/styles/mypage';
import Header from '../../components/Inc/HeaderComponent';
import Text from '../../components/Inc/TextComponent';
import EmptyComponent from '../../components/Inc/EmptyComponent';
import ButtonComponent from '../../components/Inc/ButtonComponent';
import FastImage from 'react-native-fast-image';

const Coupon = ({navigation, route}) => {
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
        <Header title={t('common:accommodationVoucherDetails')} />
        <ScrollView>
          <View style={layoutStyles.pageBottom}>
            <View style={[layoutStyles.tab, communityStyles.tab]}>
              {/* tab selected : add 'layoutStyles.isSelected, layoutStyles.isSelectedTxt' */}
              <TouchableOpacity
                onPress={() => navigation.navigate('CouponList')}
                style={[layoutStyles.link, layoutStyles.isSelected]}>
                <Text style={[layoutStyles.linkTxt, layoutStyles.isSelectedTxt]}>
                  {t('common:remainingVoucher')}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => navigation.navigate('CouponRegister')}
                style={[layoutStyles.link]}>
                <Text style={[layoutStyles.linkTxt]}>
                  {t('common:addVoucher')}
                </Text>
              </TouchableOpacity>
            </View>
            <View style={[layoutStyles.paddingWrap]}>
              <Text
                style={[formStyles.comTextLabel, formStyles.comTextDateLabel]}>
                WAFL {t('common:useHistory')}
              </Text>
              <View style={buttonStyles.datePickWrap}>
                <ButtonComponent
                  style={[buttonStyles.btnDatePick, buttonStyles.flex1]}
                  afterIcon={require('../../assets/img/icon_calendar.png')}
                  afterIconType={buttonStyles.btnDatePickIcon}>
                  <Text style={buttonStyles.txt}>23.04.01</Text>
                </ButtonComponent>
                <Text style={buttonStyles.ico}>~</Text>
                <ButtonComponent
                  style={[buttonStyles.btnDatePick, buttonStyles.flex1]}
                  afterIcon={require('../../assets/img/icon_calendar.png')}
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
                <View
                  style={[buttonStyles.dateSortItem, buttonStyles.isSelected]}>
                  <Text
                    style={[
                      buttonStyles.dateSortItemTxt,
                      buttonStyles.isSelectedTxt,
                    ]}>
                    {t('common:all')}
                  </Text>
                </View>
                <View style={buttonStyles.dateSortItem}>
                  <Text style={buttonStyles.dateSortItemTxt}>
                    1{t('common:month')}
                  </Text>
                </View>
                <View style={buttonStyles.dateSortItem}>
                  <Text style={buttonStyles.dateSortItemTxt}>
                    3{t('common:month')}
                  </Text>
                </View>
                <View style={buttonStyles.dateSortItem}>
                  <Text style={buttonStyles.dateSortItemTxt}>
                    1{t('common:month')}
                  </Text>
                </View>
                <View style={buttonStyles.dateSortItem}>
                  <Text style={buttonStyles.dateSortItemTxt}>
                    3{t('common:month')}
                  </Text>
                </View>
              </View>
            </View>
            <View style={[layoutStyles.flexRowStart, myStyles.listTop]}>
              <Text style={[myStyles.walletTxt2, textStyles.bold]}>
                {t('common:total')}{' '}
                <Text style={[textStyles.blueBold]}>
                  3 {t('common:totalCases')}
                </Text>
              </Text>
              <View style={[layoutStyles.flexRowStart, layoutStyles.posRight]}>
                <TouchableOpacity>
                  <Text style={[myStyles.walletTabTxt, myStyles.isSelectedTxt]}>
                    {t('common:toUse')}
                  </Text>
                </TouchableOpacity>
                <View style={commonStyles.bar} />
                <TouchableOpacity>
                  <Text style={myStyles.walletTabTxt}>{t('common:used')}</Text>
                </TouchableOpacity>
              </View>
            </View>
            {/* no data */}
            <EmptyComponent>
              {t('common:noHistory')}
            </EmptyComponent>
            {/* data */}
            <View>
              <View style={[layoutStyles.flexRowCenter, myStyles.walletItem]}>
                <View style={layoutStyles.flex1}>
                  <Text
                    style={myStyles.walletTitle}
                    numberOfLines={1}
                    ellipsizeMode="tail">
                    {`그랜드 하얏트 서울그랜드 하얏트 서울그랜드 하얏트 서울그랜드 하얏트 서울그랜드 하얏트 서울그랜드 하얏트 서울그랜드 하얏트 서울`}
                  </Text>
                  <View>
                    <Text style={myStyles.walletDate}>23.03.01 ~ 23.02.03</Text>
                    <Text style={myStyles.walletDateTxt}>
                      {t('common:guestRoom')} 1{t('common:listCount')} /{' '}
                      {t('common:adult')} 1{t('common:people')}{' '}
                      {t('common:children')} 2{t('common:people')}
                    </Text>
                  </View>
                  <Text style={myStyles.walletTxt}>
                    {t('common:dateIssue')} : 2023.02.01
                  </Text>
                  <Text style={myStyles.walletTxt2}>
                    {t('common:usePeriod')} : 2023.02.01 ~ 2023.03.01
                  </Text>
                </View>
                <TouchableOpacity
                  style={[layoutStyles.posRight, layoutStyles.relative]}>
                  <FastImage
                    source={require('../../assets/img/icon_coupon_off.png')}
                    style={[myStyles.iconCoupon]}
                  />
                  <Text style={myStyles.iconCouponTxt}>{t('common:used')}</Text>
                </TouchableOpacity>
              </View>
              <View style={[layoutStyles.flexRowCenter, myStyles.walletItem]}>
                <View style={layoutStyles.flex1}>
                  <Text
                    style={myStyles.walletTitle}
                    numberOfLines={1}
                    ellipsizeMode="tail">
                    {`그랜드 하얏트 서울`}
                  </Text>
                  <View>
                    <Text style={myStyles.walletDate}>23.03.01 ~ 23.02.03</Text>
                    <Text style={myStyles.walletDateTxt}>
                      {t('common:guestRoom')} 1{t('common:listCount')} /{' '}
                      {t('common:adult')} 1{t('common:people')}{' '}
                      {t('common:children')} 2{t('common:people')}
                    </Text>
                  </View>
                  <Text style={myStyles.walletTxt}>
                    {t('common:dateIssue')} : 2023.02.01
                  </Text>
                  <Text style={myStyles.walletTxt2}>
                    {t('common:usePeriod')} : 2023.02.01 ~ 2023.03.01
                  </Text>
                </View>
                <TouchableOpacity
                  style={[layoutStyles.posRight, layoutStyles.relative]}>
                  <FastImage
                    source={require('../../assets/img/icon_coupon_on.png')}
                    style={[myStyles.iconCoupon]}
                  />
                  <Text style={[myStyles.iconCouponTxt, textStyles.blue]}>
                    {t('common:toUse')}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};
export default Coupon;
