import React from 'react';
import {Dimensions} from 'react-native';
import ContentLoader, {Rect} from 'react-content-loader/native';

const RecommandedTourLoader = () => {
  const screenWidth = Dimensions.get('window').width;

  return (
    <ContentLoader height={400} width={screenWidth}>
      <Rect
        x={5}
        y={10}
        width={screenWidth - 100}
        height={350}
        rx={10}
        ry={10}
      />
      <Rect
        x={screenWidth - 80}
        y={10}
        width={screenWidth - 140}
        height={350}
        rx={10}
        ry={10}
      />
    </ContentLoader>
  );
};

export default RecommandedTourLoader;
