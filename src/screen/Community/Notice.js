import React, {useState, useEffect} from 'react';
import {
  View,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  BackHandler,
  StatusBar,
  Platform,
  FlatList,
} from 'react-native';
import {useTranslation} from 'react-i18next';
import layoutStyles from '../../assets/styles/layout';
import buttonStyles from '../../assets/styles/button';
import communityStyles from '../../assets/styles/community';
import Text from '../../components/Inc/TextComponent';
import Header from '../../components/Inc/HeaderComponent';
import Dropdown from '../../components/Inc/Dropdown';
import EmptyComponent from '../../components/Inc/EmptyComponent';
import {useDispatch, useSelector} from 'react-redux';
import {communityCreators} from './redux/community.action';
import {cutStringAfterT} from '../../utils/functions';
import NewsLoader from '../../components/skeltonLoaders/newsLoader';

const Notice = ({navigation, route}) => {
  const {t, i18n} = useTranslation();
  const selectedLanguageCode = i18n.language;
  const dispatch = useDispatch();

  const {noticeList} = useSelector(state => state?.community);
  const {noticeListLoading} = useSelector(state => state?.loadingStates);

  useEffect(() => {
    dispatch(communityCreators.noticeList({lang: selectedLanguageCode}));
  }, []);
  const [selected, setSelected] = useState({});
  const data = [
    {label: t('common:event'), value: '0'},
    {label: t('common:notice'), value: '1'},
    {label: t('common:magazine'), value: '3'},
    {label: t('common:special'), value: '4'},
  ];
  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => true,
    );
    return () => backHandler.remove();
  }, []);
  if (Platform.OS === 'android') {
    StatusBar.setBackgroundColor('#000');
    // StatusBar.setTranslucent(false);
    StatusBar.setBarStyle('light-content');
  }

  const renderNews = ({item}) => {
    return (
      <View style={[communityStyles.noticeItem]}>
        <TouchableOpacity
          onPress={() => navigation.navigate('NoticeDetail', {idx: item?.idx})}>
          <View style={layoutStyles.flexRowStart}>
            <View style={communityStyles.icoBlue}>
              <Text style={communityStyles.icoBlueTxt}>{item?.gubun}</Text>
            </View>
            <Text
              style={communityStyles.title}
              numberOfLines={1}
              ellipsizeMode="tail">
              {item?.title}
            </Text>
          </View>
          <Text style={communityStyles.date}>
            {cutStringAfterT(item?.reg_dtm)}
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={[layoutStyles.container, layoutStyles.containerBlack]}>
      <StatusBar
        translucent={false}
        backgroundColor={'#000'}
        barStyle={'light-content'}
      />
      <View style={layoutStyles.container}>
        <Header title={t('common:waffleStayNews')} bottom={true} />

        {/* <View>
        <TouchableOpacity onPress={() => navigation.navigate('Notice')}>
          <Text>{t('common:notice')}</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('MagazineList')}>
          <Text>{t('common:magazine')}</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('EventList')}>
          <Text>{t('common:event')}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => navigation.navigate('SpecialPriceList')}>
          <Text>{t('common:special')}</Text>
        </TouchableOpacity>
      </View> */}
        {/* SelectBox.
        <View style={[layoutStyles.centerPadding, layoutStyles.boardTop24]}>
          <View style={[buttonStyles.dropdownWrap, buttonStyles.dropdownFull]}>
            <Dropdown
              label={t('common:notice')}
              data={data}
              onSelect={setSelected}
            />
          </View>
        </View>
        */}
        {/* data */}
        {/* <ScrollView> */}
        <View style={[layoutStyles.pageBottom]}>
          <View style={communityStyles.listWrap}>
            <FlatList
              data={noticeListLoading ? [] : noticeList?.data?.dataList}
              renderItem={renderNews}
              showsVerticalScrollIndicator={false}
              ListEmptyComponent={
                noticeListLoading ? <NewsLoader /> : <EmptyComponent />
              }
            />

            {/*
              <View style={[communityStyles.noticeItem]}>
                <TouchableOpacity
                  onPress={() => navigation.navigate('NoticeDetail')}>
                  <View style={layoutStyles.flexRowStart}>
                    <Text
                      style={communityStyles.title}
                      numberOfLines={1}
                      ellipsizeMode="tail">
                      지속 가능 여행이 대세… 와플스테이, 소비자 여행 트렌드 발표
                    </Text>
                  </View>
                  <Text style={communityStyles.date}>
                    2023.03.01~2023.05.01
                  </Text>
                </TouchableOpacity>
              </View>
              <View style={[communityStyles.noticeItem]}>
                <TouchableOpacity
                  onPress={() => navigation.navigate('NoticeDetail')}>
                  <View style={layoutStyles.flexRowStart}>
                    <Text
                      style={communityStyles.title}
                      numberOfLines={1}
                      ellipsizeMode="tail">
                      지속 가능 여행이 대세… 와플스테이, 소비자 여행 트렌드 발표
                    </Text>
                  </View>
                  <Text style={communityStyles.date}>
                    2023.03.01~2023.05.01
                  </Text>
                </TouchableOpacity>
              </View>
              <View style={[communityStyles.noticeItem]}>
                <TouchableOpacity
                  onPress={() => navigation.navigate('NoticeDetail')}>
                  <View style={layoutStyles.flexRowStart}>
                    <Text
                      style={communityStyles.title}
                      numberOfLines={1}
                      ellipsizeMode="tail">
                      지속 가능 여행이 대세… 와플스테이, 소비자 여행 트렌드
                      발표지속 가능 여행이 대세… 와플스테이, 소비자 여행 트렌드
                      발표
                    </Text>
                  </View>
                  <Text style={communityStyles.date}>
                    2023.03.01~2023.05.01
                  </Text>
                </TouchableOpacity>
              </View>
              <View style={[communityStyles.noticeItem]}>
                <TouchableOpacity
                  onPress={() => navigation.navigate('NoticeDetail')}>
                  <View style={layoutStyles.flexRowStart}>
                    <Text
                      style={communityStyles.title}
                      numberOfLines={1}
                      ellipsizeMode="tail">
                      지속 가능 여행이 대세… 와플스테이, 소비자 여행 트렌드 발표
                    </Text>
                  </View>
                  <Text style={communityStyles.date}>
                    2023.03.01~2023.05.01
                  </Text>
                </TouchableOpacity>
              </View>
              <View style={[communityStyles.noticeItem]}>
                <TouchableOpacity
                  onPress={() => navigation.navigate('NoticeDetail')}>
                  <View style={layoutStyles.flexRowStart}>
                    <Text
                      style={communityStyles.title}
                      numberOfLines={1}
                      ellipsizeMode="tail">
                      지속 가능 여행이 대세… 와플스테이, 소비자 여행 트렌드 발표
                    </Text>
                  </View>
                  <Text style={communityStyles.date}>
                    2023.03.01~2023.05.01
                  </Text>
                </TouchableOpacity>
              </View>
              <View style={[communityStyles.noticeItem]}>
                <TouchableOpacity
                  onPress={() => navigation.navigate('NoticeDetail')}>
                  <View style={layoutStyles.flexRowStart}>
                    <Text
                      style={communityStyles.title}
                      numberOfLines={1}
                      ellipsizeMode="tail">
                      지속 가능 여행이 대세… 와플스테이, 소비자 여행 트렌드 발표
                    </Text>
                  </View>
                  <Text style={communityStyles.date}>
                    2023.03.01~2023.05.01
                  </Text>
                </TouchableOpacity>
              </View>
              <View style={[communityStyles.noticeItem]}>
                <TouchableOpacity
                  onPress={() => navigation.navigate('NoticeDetail')}>
                  <View style={layoutStyles.flexRowStart}>
                    <Text
                      style={communityStyles.title}
                      numberOfLines={1}
                      ellipsizeMode="tail">
                      지속 가능 여행이 대세… 와플스테이, 소비자 여행 트렌드 발표
                    </Text>
                  </View>
                  <Text style={communityStyles.date}>
                    2023.03.01~2023.05.01
                  </Text>
                </TouchableOpacity>
              </View>
              <View style={[communityStyles.noticeItem]}>
                <TouchableOpacity
                  onPress={() => navigation.navigate('NoticeDetail')}>
                  <View style={layoutStyles.flexRowStart}>
                    <Text
                      style={communityStyles.title}
                      numberOfLines={1}
                      ellipsizeMode="tail">
                      지속 가능 여행이 대세… 와플스테이, 소비자 여행 트렌드 발표
                    </Text>
                  </View>
                  <Text style={communityStyles.date}>
                    2023.03.01~2023.05.01
                  </Text>
                </TouchableOpacity>
              </View>
              <View style={[communityStyles.noticeItem]}>
                <TouchableOpacity
                  onPress={() => navigation.navigate('NoticeDetail')}>
                  <View style={layoutStyles.flexRowStart}>
                    <Text
                      style={communityStyles.title}
                      numberOfLines={1}
                      ellipsizeMode="tail">
                      지속 가능 여행이 대세… 와플스테이, 소비자 여행 트렌드 발표
                    </Text>
                  </View>
                  <Text style={communityStyles.date}>
                    2023.03.01~2023.05.01
                  </Text>
                </TouchableOpacity>
              </View>
              */}
          </View>
        </View>
        {/* </ScrollView> */}
        {/* no data */}
        {/* <EmptyComponent>{t('common:noData')}</EmptyComponent> */}
      </View>
    </SafeAreaView>
  );
};
export default Notice;
