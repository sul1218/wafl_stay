import React from 'react';
import {Dimensions} from 'react-native';
import ContentLoader, {Rect} from 'react-content-loader/native';

const BookHotelLoader = () => {
  const screenWidth = Dimensions.get('window').width;

  return (
    <ContentLoader height={1000} width={screenWidth}>
      <Rect x={15} y={30} width={screenWidth / 2} height={30} />
      <Rect x={15} y={70} width={screenWidth / 2 - 40} height={30} />
      <Rect x={15} y={110} width={120} height={120} />
      <Rect x={140} y={120} width={140} height={20} />
      <Rect x={140} y={160} width={120} height={20} />
      <Rect x={140} y={200} width={180} height={20} />
      <Rect x={15} y={250} width={screenWidth - 30} height={120} />
      <Rect x={15} y={390} width={screenWidth - 30} height={120} />
      <Rect x={15} y={530} width={screenWidth - 30} height={120} />
    </ContentLoader>
  );
};

export default BookHotelLoader;
