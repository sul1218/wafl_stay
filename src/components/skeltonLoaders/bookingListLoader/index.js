import React from 'react';
import {Dimensions} from 'react-native';
import ContentLoader, {Rect} from 'react-content-loader/native';

const BookingListLoader = () => {
  const screenWidth = Dimensions.get('window').width;

  return (
    <ContentLoader height={800} width={screenWidth}>
      <Rect x={15} y={20} width={180} height={20} />
      <Rect x={230} y={20} width={60} height={20} />
      <Rect x={15} y={60} width={220} height={20} />
      <Rect x={15} y={90} width={250} height={20} />
      <Rect x={15} y={120} width={150} height={80} />

      <Rect x={15} y={210} width={180} height={20} />
      <Rect x={230} y={210} width={60} height={20} />
      <Rect x={15} y={250} width={220} height={20} />
      <Rect x={15} y={280} width={250} height={20} />
      <Rect x={15} y={310} width={150} height={80} />
    </ContentLoader>
  );
};

export default BookingListLoader;
