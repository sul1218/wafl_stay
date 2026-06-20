import React from 'react';
import {View, Text} from 'react-native';
import lyaoutStyles from '../../../../assets/styles/layout';
import textStyles from '../../../../assets/styles/text';

const CitiesNotAvailable = () => {
  return (
    <View style={lyaoutStyles.citiesContainer}>
      <Text style={textStyles.emptyCityList}>No cities available</Text>
    </View>
  );
};

export default CitiesNotAvailable;
