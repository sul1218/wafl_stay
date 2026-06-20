import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {useTranslation} from 'react-i18next';
import mainStyles from '../../assets/styles/main';
import FastImage from 'react-native-fast-image';

export default function EventList({navigation, route}) {
  const {t} = useTranslation();
  return (
    <>
      <View style={styles.item}>
        <TouchableOpacity onPress={() => navigation.navigate('Event1')}>
          <FastImage
            source={require('../../assets/img/main_event_01.jpg')}
            style={mainStyles.eventThumb}
          />
          <View style={mainStyles.eventInfo}>
            <Text style={mainStyles.eventTit} ellipsizeMode="tail">
              {t('common:event1Title')}
            </Text>
            <Text style={mainStyles.eventTit} ellipsizeMode="tail">
              {t('common:event1SubTitle')}
            </Text>
          </View>
        </TouchableOpacity>
      </View>
      <View style={styles.item}>
        <TouchableOpacity onPress={() => navigation.navigate('Event1')}>
          <FastImage
            source={require('../../assets/img/main_event_02.jpg')}
            style={mainStyles.eventThumb}
          />
          <View style={mainStyles.eventInfo}>
            <Text style={mainStyles.eventTit} ellipsizeMode="tail">
              {t('common:event2Title')}
            </Text>
            <Text style={mainStyles.eventTit} ellipsizeMode="tail">
              {t('common:event2SubTitle')}
            </Text>
          </View>
        </TouchableOpacity>
      </View>
      <View style={styles.item}>
        <FastImage
          source={require('../../assets/img/main_event_03.jpg')}
          style={mainStyles.eventThumb}
        />
        <View style={mainStyles.eventInfo}>
          <Text style={mainStyles.eventTit} ellipsizeMode="tail">
            {t('common:event3Title')}
          </Text>
          <Text style={mainStyles.eventTit} ellipsizeMode="tail">
            {t('common:event3SubTitle')}
          </Text>
        </View>
      </View>
      <View style={styles.item}>
        <FastImage
          source={require('../../assets/img/main_event_04.jpg')}
          style={mainStyles.eventThumb}
        />
        <View style={mainStyles.eventInfo}>
          <Text style={mainStyles.eventTit} ellipsizeMode="tail">
            {t('common:event4Title')}
          </Text>
          <Text style={mainStyles.eventTit} ellipsizeMode="tail">
            {t('common:event4SubTitle')}
          </Text>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  item: {
    width: 170,
    marginRight: 10,
  },
});
