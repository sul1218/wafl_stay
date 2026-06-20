import React from 'react';
import {Dimensions} from 'react-native';
import ContentLoader, {Rect} from 'react-content-loader/native';

const HotelSearchFiltersLoader = () => {
  const screenWidth = Dimensions.get('window').width;

  return (
    <ContentLoader height={1000} width={screenWidth}>
      <Rect x={5} y={10} width={screenWidth - 160} height={20} />
      <Rect x={screenWidth - 85} y={10} width={40} height={20} />
      <Rect x={5} y={35} width={screenWidth - 50} height={5} />
      <Rect x={5} y={60} width={screenWidth - 160} height={20} />
      <Rect x={screenWidth - 85} y={60} width={40} height={20} />
      <Rect x={5} y={85} width={screenWidth - 50} height={5} />
      <Rect x={5} y={110} width={screenWidth - 160} height={20} />
      <Rect x={screenWidth - 85} y={110} width={40} height={20} />
      <Rect x={5} y={135} width={screenWidth - 50} height={5} />
      <Rect x={5} y={160} width={screenWidth - 160} height={20} />
      <Rect x={screenWidth - 85} y={160} width={40} height={20} />
      <Rect x={5} y={185} width={screenWidth - 50} height={5} />
      <Rect x={5} y={210} width={screenWidth - 160} height={20} />
      <Rect x={screenWidth - 85} y={210} width={40} height={20} />
      <Rect x={5} y={235} width={screenWidth - 50} height={5} />
      <Rect x={5} y={260} width={screenWidth - 160} height={20} />
      <Rect x={screenWidth - 85} y={260} width={40} height={20} />
      <Rect x={5} y={285} width={screenWidth - 50} height={5} />
    </ContentLoader>
  );
};

export default HotelSearchFiltersLoader;
