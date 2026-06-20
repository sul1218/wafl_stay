import React from 'react';
import {Dimensions} from 'react-native';
import ContentLoader, {Rect} from 'react-content-loader/native';

const HotelListLoader = () => {
  const screenWidth = Dimensions.get('window').width;

  return (
    <ContentLoader height={800} width={screenWidth}>
      <Rect x={5} y={20} width={screenWidth - 35} height={200} />
      <Rect x={5} y={230} width={screenWidth - 100} height={25} />
      <Rect x={5} y={265} width={screenWidth - 140} height={25} />
      <Rect x={5} y={300} width={screenWidth - 160} height={25} />
      <Rect x={screenWidth - 200} y={335} width={160} height={25} />
      <Rect x={5} y={370} width={screenWidth - 35} height={200} />
      <Rect x={5} y={580} width={screenWidth - 100} height={25} />
      <Rect x={5} y={615} width={screenWidth - 140} height={25} />
      <Rect x={5} y={650} width={screenWidth - 160} height={25} />
      <Rect x={screenWidth - 200} y={685} width={160} height={25} />
    </ContentLoader>
  );
};

export default HotelListLoader;
