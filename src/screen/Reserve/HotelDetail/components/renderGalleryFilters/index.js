import React from 'react';
import {TouchableOpacity, Text} from 'react-native';
import reserveStyles from '../../../../../assets/styles/reserve';

const RenderGalleryFilters = ({
  item,
  selected,
  setSelected,
  setGalleryImages,
}) => {
  return (
    <TouchableOpacity
      onPress={() => {
        setSelected(item?.group), setGalleryImages(item?.images);
      }}
      style={[
        reserveStyles.btnFacility,
        item?.group === selected ? reserveStyles.isSelected : null,
      ]}>
      <Text
        style={[
          reserveStyles.btnFacilityTxt,
          item?.group === selected ? reserveStyles.isSelectedTxt : null,
        ]}>
        {item?.group}
      </Text>
    </TouchableOpacity>
  );
};

export default RenderGalleryFilters;
