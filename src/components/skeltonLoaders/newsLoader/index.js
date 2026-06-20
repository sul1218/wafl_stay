import React from 'react';
import {Dimensions} from 'react-native';
import ContentLoader, {Rect} from 'react-content-loader/native';

const NewsLoader = () => {
  const screenWidth = Dimensions.get('window').width;

  return (
    <ContentLoader height={400} width={screenWidth}>
      <Rect
        x={10}
        y={10}
        width={screenWidth - 20}
        height={60}
        rx={10}
        ry={10}
      />
      <Rect
        x={10}
        y={80}
        width={screenWidth - 20}
        height={60}
        rx={10}
        ry={10}
      />
      <Rect
        x={10}
        y={150}
        width={screenWidth - 20}
        height={60}
        rx={10}
        ry={10}
      />
    </ContentLoader>
  );
};

export default NewsLoader;
