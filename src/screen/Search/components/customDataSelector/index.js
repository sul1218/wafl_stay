import React, {useState} from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import CalendarPicker from 'react-native-calendar-picker';

const CustomDateSelector = () => {
  const [selectedStartDate, setSelectedStartDate] = useState(null);
  const [selectedEndDate, setSelectedEndDate] = useState(null);

  const handleDateSelection = date => {
    if (!selectedStartDate || selectedEndDate) {
      setSelectedStartDate(date);
      setSelectedEndDate(null);
    } else if (date >= selectedStartDate) {
      setSelectedEndDate(date);
    } else {
      setSelectedEndDate(selectedStartDate);
      setSelectedStartDate(date);
    }
  };

  const renderMonth = (year, month) => {
    const currentDate = new Date(year, month - 1);
    const monthLabel = currentDate.toLocaleString('default', {month: 'long'});
    const daysInMonth = new Date(year, month, 0).getDate();

    return (
      <View key={`${year}-${month}`} style={styles.monthContainer}>
        <Text style={styles.monthLabel}>{monthLabel}</Text>
        <View style={styles.dateContainer}>
          {renderDaysOfWeek()}
          {renderDates(year, month, daysInMonth)}
        </View>
      </View>
    );
  };

  const renderDaysOfWeek = () => {
    const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    return (
      <View style={styles.daysOfWeekContainer}>
        {daysOfWeek.map(day => (
          <Text key={day} style={styles.dayOfWeekText}>
            {day}
          </Text>
        ))}
      </View>
    );
  };

  const renderDates = (year, month, daysInMonth) => {
    const dates = [];

    for (let day = 1; day <= daysInMonth; day++) {
      const date = `${year}-${month.toString().padStart(2, '0')}-${day
        .toString()
        .padStart(2, '0')}`;
      const dayOfWeek = new Date(date).toLocaleDateString('default', {
        weekday: 'short',
      });
      dates.push({date, dayOfWeek});
    }

    return (
      <View style={styles.datesContainer}>
        {dates.map(({date, dayOfWeek}) => renderDateButton(date, dayOfWeek))}
      </View>
    );
  };

  const renderDateButton = (date, dayOfWeek) => {
    const isActive = selectedStartDate === date || selectedEndDate === date;
    const isInRange =
      selectedStartDate &&
      selectedEndDate &&
      date >= selectedStartDate &&
      date <= selectedEndDate;

    let buttonStyle = styles.inactiveButton;
    let textStyle = styles.inactiveButtonText;

    if (isActive) {
      buttonStyle = styles.activeButton;
      textStyle = styles.activeButtonText;
    } else if (isInRange) {
      buttonStyle = styles.inRangeButton;
      textStyle = styles.inRangeButtonText;
    }

    return (
      <TouchableOpacity
        key={date}
        style={buttonStyle}
        onPress={() => handleDateSelection(date)}>
        <Text style={textStyle}>{date.split('-')[2]}</Text>
        {/* <Text style={styles.dayOfWeekText}>{dayOfWeek}</Text> */}
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {renderMonth(2023, 6)}
      {renderMonth(2023, 7)}
      {renderMonth(2023, 8)}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    marginTop: 20,
  },
  monthContainer: {
    marginBottom: 20,
  },
  monthLabel: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  daysOfWeekContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  dayOfWeekText: {
    fontWeight: 'bold',
    fontSize: 14,
    color: '#777',
  },
  datesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  inactiveButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#ECECEC',
    margin: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#4A90E2',
    margin: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inactiveButtonText: {
    color: '#777',
    fontSize: 16,
  },
  activeButtonText: {
    color: '#FFF',
    fontSize: 16,
  },
  inRangeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#4A90E2',
    margin: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inRangeButtonText: {
    color: '#FFF',
    fontSize: 16,
  },
});

export default CustomDateSelector;
