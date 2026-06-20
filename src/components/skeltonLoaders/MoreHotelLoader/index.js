import React from 'react';
import {Dimensions} from 'react-native';
import ContentLoader, {Rect} from 'react-content-loader/native';

export const MoreHotelLoader = () => {
  const screenWidth = Dimensions.get('window').width;

  return (
    <ContentLoader height={800} width={screenWidth}>
      <Rect x={15} y={20} width={screenWidth - 35} height={100} />
      <Rect x={15} y={130} width={screenWidth - 35} height={100} />
      <Rect x={15} y={240} width={screenWidth - 35} height={100} />
      <Rect x={15} y={350} width={screenWidth - 35} height={100} />
      <Rect x={15} y={460} width={screenWidth - 35} height={100} />
      <Rect x={15} y={570} width={screenWidth - 35} height={100} />
    </ContentLoader>
  );
};
