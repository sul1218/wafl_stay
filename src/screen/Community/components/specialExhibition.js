import React, {useEffect, useState} from 'react';
import {View, Text, ScrollView, TouchableOpacity, FlatList} from 'react-native';
import layoutStyles from '../../../assets/styles/layout';
import communityStyles from '../../../assets/styles/community';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import FastImage from 'react-native-fast-image';
import {useDispatch, useSelector} from 'react-redux';
import {communityCreators} from '../redux/community.action';
import moment from 'moment';
import HotelListLoader from '../../../components/skeltonLoaders/hotelListLoader';

const SpecialExhibition = () => {
  const [isSelected, setIsSelected] = useState(true);
  const navigation = useNavigation();
  const {t} = useTranslation();
  const dispatch = useDispatch();

  const {specialList} = useSelector(state => state?.community);
  const {noticeListLoading} = useSelector(state => state?.loadingStates);

  useEffect(() => {
    dispatch(communityCreators.specialList());
  }, []);
  return (
    <ScrollView>
      <View style={layoutStyles.pageBottom}>
        <View style={layoutStyles.tab}>
          {/* tab selected : add 'layoutStyles.isSelected, layoutStyles.isSelectedTxt' */}
          <TouchableOpacity
            onPress={() => setIsSelected(true)}
            style={[
              layoutStyles.link,
              isSelected ? layoutStyles.isSelected : null,
            ]}>
            <Text
              style={[
                layoutStyles.linkTxt,
                isSelected ? layoutStyles.isSelectedTxt : null,
              ]}>
              {t('common:sale')}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setIsSelected(false)}
            style={[
              layoutStyles.link,
              !isSelected ? layoutStyles.isSelected : null,
            ]}>
            <Text
              style={[
                layoutStyles.linkTxt,
                !isSelected ? layoutStyles.isSelectedTxt : null,
              ]}>
              {t('common:salesEnd')}
            </Text>
          </TouchableOpacity>
        </View>
        {/* data list */}
        {!noticeListLoading ? (
          <View style={[layoutStyles.centerPadding]}>
            <View style={layoutStyles.boardTop24}>
              <FlatList
                data={specialList}
                renderItem={({item}) => (
                  <>
                    {isSelected &&
                    item.eddate > moment().format().slice(0, 10) ? (
                      <View style={[communityStyles.item]}>
                        <TouchableOpacity
                          onPress={() =>
                            navigation.navigate('SpecialPriceDetail', item?.idx)
                          }>
                          <View style={layoutStyles.flexRowStart}>
                            <View style={communityStyles.imgBox}>
                              <FastImage
                                source={{uri: item?.img_url}}
                                style={communityStyles.infoThumbnail}
                              />
                            </View>
                            <View style={communityStyles.itemBox}>
                              <Text
                                style={[
                                  communityStyles.title,
                                  communityStyles.itemTit,
                                ]}>
                                {item?.title}
                              </Text>
                              <Text style={communityStyles.date}>
                                {item?.stdate} ~ {item?.eddate}
                              </Text>
                              <Text style={communityStyles.txt}>
                                제주도의 넓은 평원에서 라운딩을 즐겨보세요.
                              </Text>
                              <Text style={communityStyles.price}>
                                400,000원
                              </Text>
                            </View>
                          </View>
                        </TouchableOpacity>
                      </View>
                    ) : null}
                    {!isSelected &&
                    item.eddate < moment().format().slice(0, 10) ? (
                      <View style={[communityStyles.item]}>
                        <TouchableOpacity
                          onPress={() =>
                            navigation.navigate('SpecialPriceDetail')
                          }>
                          <View style={layoutStyles.flexRowStart}>
                            <View style={communityStyles.imgBox}>
                              <FastImage
                                source={{uri: item?.img_url}}
                                style={communityStyles.infoThumbnail}
                              />
                              <View
                                style={[
                                  layoutStyles.bgFinish,
                                  communityStyles.bgFinish,
                                ]}>
                                <Text style={communityStyles.bgFinishTxt}>
                                  {t('common:end')}
                                </Text>
                              </View>
                            </View>
                            <View style={communityStyles.itemBox}>
                              <Text
                                style={[
                                  communityStyles.title,
                                  communityStyles.itemTit,
                                ]}>
                                {item?.title}
                              </Text>
                              <Text style={communityStyles.date}>
                                {item?.stdate} ~ {item?.eddate}
                              </Text>
                              <Text style={communityStyles.txt}>
                                제주도의 넓은 평원에서 라운딩을 즐겨보세요.
                              </Text>
                              <Text style={communityStyles.price}>
                                400,000원
                              </Text>
                            </View>
                          </View>
                        </TouchableOpacity>
                      </View>
                    ) : null}
                  </>
                )}
                keyExtractor={item => item.idx}
              />
            </View>
          </View>
        ) : (
          <HotelListLoader />
        )}
      </View>
    </ScrollView>
  );
};

export default SpecialExhibition;
