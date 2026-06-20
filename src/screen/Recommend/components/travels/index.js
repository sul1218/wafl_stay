import React from 'react';
import {View, Text, TouchableOpacity, Dimensions} from 'react-native';
import travelStyles from '../../../../assets/styles/travel';
import FullImg from '../../../../components/Inc/fullImgComponent';
import FullImgUri from '../../../../components/Inc/fullImgURIComponent';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';

const Travels = ({travel}) => {
  const navigation = useNavigation();
  const {t, i18n} = useTranslation();
  const screenWidth = Dimensions.get('window').width;
console.log(travel);

// {"address1": "강원도 강릉시 사천면", "address2": "진리항구길 35", "content": "여섯번째 여행", "hash_tag": "#강릉|#경포대", "hit": 0, "idx": 18, "latitude": "37.8362704", "longitude": "128.8752526", "reg_date": "2023-09-01T06:19:41.000Z", "state": 0, "thumbnai_url": "https://waflstay.awsome-app.kr:4005/api/upload/board_viewer/60", "title": "여섯번째 여행"}
 
return (
    <View style={{width: screenWidth, paddingHorizontal: 10}}>
      <TouchableOpacity
        style={[travelStyles.slideItem]}
        onPress={() => navigation.navigate('RecommendDetail', {idx: travel?.idx, latitude : travel?.latitude, longitude : travel?.longitude})}>
        <View style={travelStyles.slideInfo}>
          <Text style={travelStyles.slideTit}>{travel?.title}</Text>
          <View style={travelStyles.tagWrap}>
            <Text style={travelStyles.tag}>{travel?.hash_tag}</Text>
          </View>
        </View>
        {travel?.thumbnai_url === '' ? (
          <FullImg source={require('../../../../assets/img/img_travel.jpg')} />
        ) : (
          <FullImgUri source={travel?.thumbnai_url} />
        )}
      </TouchableOpacity>
    </View>
  );
};

export default Travels;
