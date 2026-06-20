import React from 'react';
import {View, TouchableOpacity} from 'react-native';
import layoutStyles from '../../../assets/styles/layout';
import Text from '../TextComponent'; //font
import {useTranslation} from 'react-i18next';

export default function SubTabs(props) {
  const {t} = useTranslation();

  return (
    <View style={layoutStyles.tab}>
      {props?.tab?.map(item => {
        return (
          <TouchableOpacity
            onPress={() => {
              if (item?.title === t('common:planToVisit')) {
                props.getMyList('RV10');
              }
              if (item?.title === t('common:historyOfVisitCompletion')) {
                props.getMyList('RV30');
              }
              if (item?.title === t('common:refundCompletedDetail')) {
                props.getMyList('RV90');
              }
              // props.setFirstTime(false); //Functions that have never been inherited from a parent
              props.setSelectedTab(item?.title);
            }}
            style={[
              layoutStyles.link,
              props.selectedTab === item?.title && layoutStyles.isSelected,
            ]}>
            <Text
              style={[
                layoutStyles.linkTxt,
                props.selectedTab === item?.title && layoutStyles.isSelectedTxt,
              ]}>
              {item?.title}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
