import React from 'react';
import {Dimensions} from 'react-native';
import ContentLoader, {Rect} from 'react-content-loader/native';

const HotelDetailLoader = () => {
  const screenWidth = Dimensions.get('window').width;

  return (
    <ContentLoader height={1000} width={screenWidth}>
      <Rect x={15} y={20} width={screenWidth / 2} height={30} />
      <Rect x={15} y={60} width={screenWidth - 80} height={30} />
      <Rect x={20} y={100} width={60} height={30} />
      <Rect x={90} y={100} width={60} height={30} />
      <Rect x={160} y={100} width={60} height={30} />
      <Rect x={230} y={100} width={60} height={30} />
      <Rect x={300} y={100} width={60} height={30} />
      <Rect x={15} y={140} width={screenWidth - 60} height={30} />
      <Rect x={15} y={180} width={60} height={30} />
      <Rect x={100} y={180} width={60} height={30} />
      <Rect x={200} y={180} width={60} height={30} />
      <Rect x={15} y={220} width={screenWidth - 30} height={150} />
      <Rect x={15} y={380} width={screenWidth / 3} height={30} />
      <Rect x={200} y={380} width={screenWidth / 3} height={30} />
      <Rect x={15} y={420} width={screenWidth - 30} height={80} />
      <Rect x={15} y={510} width={screenWidth - 30} height={150} />
    </ContentLoader>
  );
};

export default HotelDetailLoader;
