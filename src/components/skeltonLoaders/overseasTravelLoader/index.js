import React from 'react';
import {Dimensions} from 'react-native';
import ContentLoader, {Rect} from 'react-content-loader/native';

const OverseasTravelLoader = () => {
  const screenWidth = Dimensions.get('window').width;

  return (
    <ContentLoader height={500} width={screenWidth}>
      <Rect
        x={5}
        y={10}
        width={screenWidth - 20}
        height={160}
        rx={10}
        ry={10}
      />
      <Rect
        x={5}
        y={180}
        width={screenWidth - 20}
        height={160}
        rx={10}
        ry={10}
      />
      <Rect
        x={5}
        y={350}
        width={screenWidth - 20}
        height={160}
        rx={10}
        ry={10}
      />
      <Rect
        x={5}
        y={520}
        width={screenWidth - 20}
        height={160}
        rx={10}
        ry={10}
      />
    </ContentLoader>
  );
};

export default OverseasTravelLoader;
