import React from 'react';
import {Dimensions} from 'react-native';
import ContentLoader, {Rect} from 'react-content-loader/native';

const ProfileTitleLoader = () => {
  const screenWidth = Dimensions.get('window').width;

  return (
    <ContentLoader height={50} width={screenWidth}>
      <Rect x={5} y={3} width={screenWidth / 3} height={20} rx={5} ry={5} />
      <Rect x={5} y={30} width={screenWidth / 2} height={20} rx={5} ry={5} />
    </ContentLoader>
  );
};

export default ProfileTitleLoader;
