import React from 'react';
import {View, Text} from 'react-native';
import reserveDtStyles from '../../../../assets/styles/reserveDetail';
import {useTranslation} from 'react-i18next';

const ChildrensSection = ({rooms}) => {
  const {t, i18n} = useTranslation();
  const displayString = rooms
    ? rooms.map(item => {
        const keys = Object.keys(item);
        // const ageStrings = keys
        //   .filter(key => key !== 'adult')
        //   .map(key => `Children (${key} years old) ${item[key]} people\n `)
        //   .join(', ');

        let count = 0;
        keys
        .filter(key => key !== 'adult')
        .map(key => count += item[key])

        const ageStrings = keys
        .filter(key => key !== 'adult')
        .map(key => `(${key} ${t('common:yearsOld')})`)
        .join(', ');

        if(count > 0){
          return `${t('common:child')} ${count} ${t('common:people')} ${ageStrings} `;
        }else{
          return null;
        }
       
      })
    : 'No childs';

  return (
    <View>
      <Text>{displayString}</Text>
    </View>
  );
};

export default ChildrensSection;