import React from 'react';
import {View, Text} from 'react-native';
import reserveDtStyles from '../../../../assets/styles/reserveDetail';

const ChildrensSection = occupancy => {
  const displayString = occupancy
    ? occupancy.map(item => {
        const keys = Object.keys(item);
        const ageStrings = keys
          .filter(key => key !== 'adult')
          .map(key => `Children (${key} years old) ${item[key]} people\n `)
          .join(', ');

        return `${ageStrings}`;
      })
    : 'No childs';

  return (
    <View>
      <Text>{displayString}</Text>
    </View>
  );
};

export default ChildrensSection;
