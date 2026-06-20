import React, {useState} from 'react';
import {View, SafeAreaView, ScrollView, TouchableOpacity,StatusBar, Platform} from 'react-native';
import {useTranslation} from 'react-i18next';
import layoutStyles from '../../assets/styles/layout';
import reserveStyles from '../../assets/styles/reserve';
import Text from '../../components/Inc/TextComponent';
import Header from '../../components/Inc/HeaderComponent';
import FastImage from 'react-native-fast-image';

const Faq = ({navigation, route}) => {
  const [isVisible1, setIsVisible1] = useState(false);
  const [isVisible2, setIsVisible2] = useState(false);
  const [isVisible3, setIsVisible3] = useState(false);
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
        <Header title={t('common:faq')} />
        <ScrollView>
          <View style={layoutStyles.pageBottom}>
            <View style={[layoutStyles.tab]}>
              {/* tab selected : add 'layoutStyles.isSelected, layoutStyles.isSelectedTxt' */}
              <TouchableOpacity
                style={[layoutStyles.link, layoutStyles.isSelected]}>
                <Text style={[layoutStyles.linkTxt, layoutStyles.isSelectedTxt]}>
                  계정
                </Text>
              </TouchableOpacity>
              <TouchableOpacity style={[layoutStyles.link]}>
                <Text style={[layoutStyles.linkTxt]}>결제</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[layoutStyles.link]}>
                <Text style={[layoutStyles.linkTxt]}>영상</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[layoutStyles.link]}>
                <Text style={[layoutStyles.linkTxt]}>WAFL</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[layoutStyles.link]}>
                <Text style={[layoutStyles.linkTxt]}>기타</Text>
              </TouchableOpacity>
            </View>
            <View style={[reserveStyles.contWrap]}>
              <View>
                <View style={reserveStyles.toggleWrap}>
                  <View style={layoutStyles.flexRowStart}>
                    <View style={reserveStyles.qna}>
                      <Text>Q.</Text>
                    </View>
                    <Text style={reserveStyles.toggleTit}>
                      회원가입은 어떻게 하나요?
                    </Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => {
                      setIsVisible1(!isVisible1);
                    }}
                    style={[
                      reserveStyles.btnToggle,
                      isVisible1 && reserveStyles.isActive,
                    ]}
                  />
                </View>
                {isVisible1 && (
                  <View style={reserveStyles.toggleContent}>
                    <Text style={reserveStyles.contTxt}>
                      매해 최고의 호텔에 대해 수여하는 상으로, 서비스, 품질,
                      만족도 등에 대한 엄격한 평가를 통해 선정한 카테고리별 상위
                      1%의 호텔이 수상하게 됩니다.
                    </Text>
                  </View>
                )}
              </View>
              <View>
                <View style={reserveStyles.toggleWrap}>
                  <View style={layoutStyles.flexRowStart}>
                    <View style={reserveStyles.qna}>
                      <Text>Q.</Text>
                    </View>
                    <Text style={reserveStyles.toggleTit}>
                      반려동물 동반이 가능한가요?
                    </Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => {
                      setIsVisible2(!isVisible2);
                    }}
                    style={[
                      reserveStyles.btnToggle,
                      isVisible2 && reserveStyles.isActive,
                    ]}
                  />
                </View>
                {isVisible2 && (
                  <View style={reserveStyles.toggleContent}>
                    <Text style={reserveStyles.contTxt}>
                      매해 최고의 호텔에 대해 수여하는 상으로, 서비스, 품질,
                      만족도 등에 대한 엄격한 평가를 통해 선정한 카테고리별 상위
                      1%의 호텔이 수상하게 됩니다.
                    </Text>
                  </View>
                )}
              </View>
              <View>
                <View style={reserveStyles.toggleWrap}>
                  <View style={layoutStyles.flexRowStart}>
                    <View style={reserveStyles.qna}>
                      <Text>Q.</Text>
                    </View>
                    <Text style={reserveStyles.toggleTit}>
                      체크인 시간은 어떻게 되나요?
                    </Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => {
                      setIsVisible3(!isVisible3);
                    }}
                    style={[
                      reserveStyles.btnToggle,
                      isVisible3 && reserveStyles.isActive,
                    ]}
                  />
                </View>
                {isVisible3 && (
                  <View style={reserveStyles.toggleContent}>
                    <Text style={reserveStyles.contTxt}>
                      매해 최고의 호텔에 대해 수여하는 상으로, 서비스, 품질,
                      만족도 등에 대한 엄격한 평가를 통해 선정한 카테고리별 상위
                      1%의 호텔이 수상하게 됩니다.
                    </Text>
                  </View>
                )}
              </View>
            </View>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};
export default Faq;
