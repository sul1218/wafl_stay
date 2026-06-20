import React from 'react';
import {Dimensions} from 'react-native';
import ContentLoader, {Rect} from 'react-content-loader/native';

const HotelCitiesLoader = () => {
  const screenWidth = Dimensions.get('window').width;

  return (
    <ContentLoader height={40} width={screenWidth}>
      <Rect x={15} y={10} width={60} height={30} />
      <Rect x={85} y={10} width={60} height={30} />
      <Rect x={135} y={10} width={60} height={30} />
      <Rect x={185} y={10} width={60} height={30} />
      <Rect x={235} y={10} width={60} height={30} />
    </ContentLoader>
  );
};

export default HotelCitiesLoader;
