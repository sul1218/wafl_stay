import React from 'react';
import {Dimensions} from 'react-native';
import ContentLoader, {Rect} from 'react-content-loader/native';

const BestHotelLoader = () => {
  const screenWidth = Dimensions.get('window').width;

  return (
    <ContentLoader height={500} width={screenWidth}>
      <Rect
        x={20}
        y={10}
        width={screenWidth / 2 - 20}
        height={160}
        rx={10}
        ry={10}
      />
      <Rect x={20} y={180} width={160} height={25} rx={10} ry={10} />
      <Rect x={20} y={215} width={170} height={25} rx={10} ry={10} />
      <Rect
        x={205}
        y={10}
        width={screenWidth / 2 - 20}
        height={160}
        rx={10}
        ry={10}
      />
      <Rect x={205} y={180} width={150} height={25} rx={10} ry={10} />
      <Rect x={205} y={215} width={170} height={25} rx={10} ry={10} />
      <Rect
        x={20}
        y={250}
        width={screenWidth / 2 - 20}
        height={160}
        rx={10}
        ry={10}
      />
      <Rect x={20} y={420} width={160} height={25} rx={10} ry={10} />
      <Rect x={20} y={455} width={170} height={25} rx={10} ry={10} />
      <Rect
        x={205}
        y={250}
        width={screenWidth / 2 - 20}
        height={160}
        rx={10}
        ry={10}
      />
      <Rect x={205} y={420} width={160} height={25} rx={10} ry={10} />
      <Rect x={205} y={455} width={170} height={25} rx={10} ry={10} />
    </ContentLoader>
  );
};

export default BestHotelLoader;
