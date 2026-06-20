import React from 'react';
import {Dimensions} from 'react-native';
import ContentLoader, {Rect, Circle} from 'react-content-loader/native';

export const FeedCommentsLoader = () => {
  const screenWidth = Dimensions.get('window').width;

  return (
    <>
      <ContentLoader height={2000} width={screenWidth}>
        <Rect x={15} y={20} width={screenWidth / 2} height={30} />
        <Rect x={15} y={60} width={screenWidth - 80} height={30} />
        <Rect x={15} y={100} width={screenWidth / 2} height={30} />
        <Rect x={15} y={140} width={screenWidth - 40} height={50} />
        <Rect x={15} y={600} width={screenWidth / 2} height={30} />
        <Rect x={15} y={640} width={screenWidth - 80} height={30} />
        <Rect x={15} y={700} width={screenWidth - 100} height={90} />
      </ContentLoader>
    </>
  );
};
