import React, {useState} from 'react';
import {
  View,
  SafeAreaView,
  StyleSheet,
  Alert,
  TouchableOpacity,
} from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import layoutStyles from '../../assets/styles/layout';
import buttonStyles from '../../assets/styles/button';
import Text from '../../components/Inc/TextComponent';
import Header from '../../components/Inc/HeaderComponent';
import ButtonComponent from '../../components/Inc/ButtonComponent';
import {useTranslation} from 'react-i18next';
import CalendarPicker from 'react-native-calendar-picker';
import moment from 'moment';
import ModalHeader from './components/modalHeader';
import {useDispatch, useSelector} from 'react-redux';
import {hotelSearchCreators} from './redux/hotelSearch.action';
import {Var} from '../../assets/styles/var';

// 달력
const Calendar = ({navigation, route, ...props}) => {
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const {checkInDat, checkOutDat} = useSelector(state => state?.hotelsList);
  const [selectedStartDate, setSelectedStartDate] = useState(checkInDat);
  const [selectedEndDate, setSelectedEndDate] = useState(checkOutDat);

  const four_days_later = moment().format('YYYY-MM-DD');
  const [checkIn] = useState(
    new Date(`${four_days_later}`).toISOString().split('T')[0],
  );

  const formatDate = (dateString, dayName) => {
    const date = new Date(dateString);
    const options = {
      weekday: 'short',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    };
    const formattedDate = date.toLocaleDateString('en', options);
    const [weekday, rest] = formattedDate.split(', ');
    const [month, day, year] = rest.split('/');
    return dayName
      ? `${year}.${month}.${day} ${weekday}`
      : `${year}-${month}-${day}`;
  };

  const onDateChange = (date, type) => {
    //function to handle the date change
    if (type === 'END_DATE') {
      setSelectedEndDate(date);
    } else {
      setSelectedEndDate(null);
      setSelectedStartDate(date);
    }
  };

  const handleConditions = async () => {
    if (selectedStartDate === null) {
      Alert.alert(
        ' ',
        t('common:selectCheckInDate'),
        [
          {
            text: 'ok',
            onPress: () => {},
            style: 'cancel',
          },
        ],
        {
          cancelable: false,
        },
      );
    } else if (selectedEndDate === null) {
      Alert.alert(
        ' ',
        t('common:selectCheckOutDate'),
        [
          {
            text: 'ok',
            onPress: () => {},
            style: 'cancel',
          },
        ],
        {
          cancelable: false,
        },
      );
    } else {
      dispatch(hotelSearchCreators.checkInDate(formatDate(selectedStartDate)));
      dispatch(hotelSearchCreators.checkOutDate(formatDate(selectedEndDate)));
      props?.setCalenderVisible(false);
      props?.setFetchHotels ? props?.setFetchHotels(!props?.fetchHotels) : null;
    }
  };

  return (
    <View style={layoutStyles.container}>
      <ModalHeader title={props?.title} setModal={props?.setCalenderVisible} />
      <View style={styles.textStyle}>
        <View style={styles.checkView}>
          <Text style={styles.checkHeading}>{t('common:checkIn')}</Text>
          <Text style={styles.checkDate}>
            {selectedStartDate ? formatDate(selectedStartDate, true) : ''}
          </Text>
        </View>
        <View style={styles.hypen}>
          <Text style={styles.checkDate}>{selectedStartDate ? '~' : ''}</Text>
        </View>
        <View style={styles.checkView}>
          <Text style={styles.checkHeading}>{t('common:checkOut')}</Text>
          <Text style={styles.checkDate}>
            {selectedEndDate ? formatDate(selectedEndDate, true) : ''}
          </Text>
        </View>
      </View>
      <View style={styles.container}>
        <CalendarPicker
          renderDate={moment(checkInDat)}
          startFromMonday={true}
          allowRangeSelection={true}
          scrollable={true}
          horizontal={false}
          minDate={new Date(2018, 1, 1)}
          maxDate={new Date(2050, 6, 3)}
          disabledDates={date => {
            var startDate = '1900-01-01';
            var endDate = checkIn;
            return date.isBetween(startDate, endDate);
          }}
          weekdays={['Mon', 'Tue', 'Wed', 'Thur', 'Fri', 'Sat', 'Sun']}
          months={[
            'January',
            'Febraury',
            'March',
            'April',
            'May',
            'June',
            'July',
            'August',
            'September',
            'October',
            'November',
            'December',
          ]}
          previousTitle={t('common:previous')}
          nextTitle={t('common:next')}
          todayBackgroundColor="#fff"
          todayTextStyle={{
            borderWidth: 1,
            borderRadius: 100,
            paddingVertical: 4,
            paddingHorizontal: 6,
            borderColor: 'blue',
            color: 'blue',
          }}
          selectedDayColor="#E5EDFA"
          selectedRangeStartStyle={{
            backgroundColor: '#5A93EB',
          }}
          selectedRangeEndStyle={{
            backgroundColor: '#5A93EB',
          }}
          selectedRangeStartTextStyle={{
            color: '#fff',
          }}
          selectedRangeEndTextStyle={{
            color: '#fff',
          }}
          selectedDayTextColor="#000"
          textStyle={{
            fontFamily: 'Cochin',
            color: '#000000',
          }}
          onDateChange={onDateChange}
          selectedStartDate={checkInDat}
          selectedEndDate={checkOutDat}
        />
      </View>

      <View
        style={{
          flex: 0.15,
          width: '100%',
          // position: 'absolute',
          // bottom: 20,
          backgroundColor: '#fff',
        }}>
        <TouchableOpacity
          style={styles.buttonItem}
          onPress={() => handleConditions()}>
          <Text style={styles.buttonText}>{t('common:Apply')}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
export default Calendar;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 30,
    backgroundColor: '#ffffff',
    padding: 16,
  },
  textStyle: {
    marginTop: 40,
    flexDirection: 'row',
  },
  titleStyle: {
    textAlign: 'center',
    fontSize: 20,
    margin: 20,
  },
  checkHeading: {fontSize: 16, color: '#222133'},
  checkDate: {
    fontSize: 18,
    color: '#2c40ff',
    marginTop: 10,
  },
  hypen: {
    marginTop: 20,
  },
  checkView: {width: '50%', alignItems: 'center'},
  buttonItem: {
    width: '100%',
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'blue',
  },
  buttonText: {
    fontSize: 19,
    fontFamily: Var.defaultFont,
    color: '#fff',
  },
});
