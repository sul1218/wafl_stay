import React from 'react';
import {Dimensions} from 'react-native';
import ContentLoader, {Rect} from 'react-content-loader/native';

const RatingLoader = () => {
  const screenWidth = Dimensions.get('window').width;

  return (
    <ContentLoader height={40} width={screenWidth}>
      <Rect x={15} y={10} width={60} height={50} />
      <Rect x={90} y={10} width={200} height={50} />
      <Rect x={300} y={10} width={40} height={50} />
      {/* //////// */}
      <Rect x={15} y={40} width={60} height={30} />
      <Rect x={90} y={40} width={200} height={30} />
      <Rect x={300} y={40} width={40} height={30} />
      {/* //////// */}
      <Rect x={15} y={200} width={60} height={30} />
      <Rect x={90} y={200} width={200} height={30} />
      <Rect x={300} y={200} width={40} height={30} />
    </ContentLoader>
  );
};

export default RatingLoader;
