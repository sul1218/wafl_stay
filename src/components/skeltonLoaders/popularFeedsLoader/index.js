import React from 'react';
import {Dimensions} from 'react-native';
import ContentLoader, {Rect} from 'react-content-loader/native';

const PopularFeedsLoader = () => {
  const screenWidth = Dimensions.get('window').width;

  return (
    <ContentLoader height={265} width={screenWidth}>
      <Rect
        x={5}
        y={10}
        width={screenWidth / 2 - 30}
        height={250}
        rx={10}
        ry={10}
      />

      <Rect
        x={screenWidth / 2 - 12}
        y={10}
        width={screenWidth / 2 - 30}
        height={250}
        rx={10}
        ry={10}
      />
    </ContentLoader>
  );
};

export default PopularFeedsLoader;
