import React from 'react';
import {Dimensions} from 'react-native';
import ContentLoader, {Rect} from 'react-content-loader/native';

const HotelRoomsLoader = () => {
  const screenWidth = Dimensions.get('window').width;

  return (
    <ContentLoader height={1000} width={screenWidth}>
      <Rect x={15} y={10} width={screenWidth - 35} height={170} />
      <Rect x={15} y={190} width={screenWidth / 2} height={30} />
      <Rect x={15} y={230} width={screenWidth / 2 - 30} height={90} />
      <Rect
        x={screenWidth / 2}
        y={230}
        width={screenWidth / 2 - 30}
        height={90}
      />

      <Rect x={15} y={330} width={screenWidth - 35} height={170} />
      <Rect x={15} y={510} width={screenWidth / 2} height={30} />
      <Rect x={15} y={550} width={screenWidth / 2 - 30} height={90} />
      <Rect
        x={screenWidth / 2}
        y={550}
        width={screenWidth / 2 - 30}
        height={90}
      />
    </ContentLoader>
  );
};

export default HotelRoomsLoader;
