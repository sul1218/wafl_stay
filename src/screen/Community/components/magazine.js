import React, {useEffect} from 'react';
import {View, Text, TouchableOpacity, FlatList, Dimensions} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import FullImgUri from '../../../components/Inc/fullImgURIComponent'; //thumnail
import {useDispatch, useSelector} from 'react-redux';
import {communityCreators} from '../redux/community.action';
import layoutStyles from '../../../assets/styles/layout';
import communityStyles from '../../../assets/styles/community';
import RenderHTML from 'react-native-render-html';
import HotelDetailLoader from '../../../components/skeltonLoaders/hotelDetailLoader';

// import buttonStyles from '../../assets/styles/button';

const Magazine = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const {magazineList} = useSelector(state => state?.community);
  const {noticeListLoading} = useSelector(state => state?.loadingStates);

  const screenWidth = Dimensions.get('screen').width;
  const renderMagazine = ({item}) => {
    return (
      <View style={communityStyles.item}>
        <TouchableOpacity
          onPress={() => navigation.navigate('MagazineDetail', item?.idx)}>
          <View style={communityStyles.imgWrap}>
            <FullImgUri
              style={communityStyles.imgEventBanner}
              source={item?.img_url}
            />
          </View>
          <View style={communityStyles.textWrap}>
            <RenderHTML
              contentWidth={screenWidth}
              source={{html: item?.content}}
            />
            <Text style={communityStyles.date}>
              {item?.stdate} ~ {item?.eddate}
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    );
  };

  useEffect(() => {
    dispatch(communityCreators.magazineList());
  }, []);
  return (
    <View style={[layoutStyles.centerPadding]}>
      <View style={communityStyles.listWrap}>
        <FlatList
          data={noticeListLoading ? [] : magazineList}
          renderItem={renderMagazine}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={noticeListLoading ? <HotelDetailLoader /> : null}
        />
      </View>
    </View>
  );
};

export default Magazine;
