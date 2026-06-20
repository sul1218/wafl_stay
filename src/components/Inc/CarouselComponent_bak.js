import React, {useEffect, useState, useCallback, useRef} from 'react';
import {
  FlatList,
  StyleSheet,
  View,
  TouchableOpacity,
  Text,
  Pressable,
  Alert,
} from 'react-native';
import FastImage from 'react-native-fast-image';

export default function Carousel({data, slideWidth, gap, offset}) {
  const [slideIdx, setSlideIdx] = useState(0);
  const imageSize = {width: slideWidth, marginHorizontal: gap / 2, height: 200};
  const currentIndex = useRef(0);
  const flatListRef = useRef < FlatList > null;
  const [isNextDisabled, setIsNextDisabled] = useState(false);
  const [isPrevDisabled, setIsPrevDisabled] = useState(false);
  function renderItem({item}) {
    return (
      <TouchableOpacity>
        <FastImage
          style={imageSize}
          source={{
            uri: item.imageUrl,
          }}
        />
      </TouchableOpacity>
    );
  }

  const onScroll = e => {
    const newIdx = Math.round(
      e.nativeEvent.contentOffset.x / (slideWidth + gap),
    );
    setSlideIdx(newIdx);
  };
  const handleOnViewableItemsChanged = useCallback(
    ({viewableItems}) => {
      const test = viewableItems.filter(({item}) => item.uri && item.title);

      if (test.length === 0) {
        return;
      }

      currentIndex.current = test[0].index;

      setIsNextDisabled(currentIndex.current === test.length);
      setIsPrevDisabled(currentIndex.current === 1);
    },
    [data],
  );

  const handleOnPrev = () => {
    // Alert(alert('?'));
    if (currentIndex.current === 1) {
      return;
    }

    if (flatListRef.current) {
      flatListRef.current.scrollToIndex({
        animated: true,
        index: currentIndex.current - 1,
      });
    }
  };

  const handleOnNext = () => {
    // Alert(alert('??'));
    if (currentIndex.current === data.length) {
      return;
    }

    if (flatListRef.current) {
      flatListRef.current.scrollToIndex({
        animated: true,
        index: currentIndex.current + 1,
      });
    }
  };

  useEffect(() => {
    currentIndex.current = 1;
    setIsPrevDisabled(true);
  }, [data]);

  return (
    <View style={styles.container}>
      <FlatList
        automaticallyAdjustContentInsets={false}
        data={data}
        decelerationRate="fast"
        horizontal
        keyExtractor={(item, idx) => `slide_${idx}`}
        onScroll={onScroll}
        renderItem={renderItem}
        snapToInterval={slideWidth + gap}
        snapToAlignment="start"
        showsHorizontalScrollIndicator={false}
        // onViewableItemsChanged={handleOnViewableItemsChanged}
        // pagingEnabled
        // contentContainerStyle={{
        //   paddingHorizontal: offset + gap / 2,
        // }}
      />
      <View style={styles.indicatorWrapper}>
        {Array.from({length: data.length}, (_, i) => i).map(i => (
          <View
            style={[
              styles.indicator,
              {backgroundColor: i === slideIdx ? '#000' : '#eee'},
            ]}
            key={`indicator_${i}`}
            focused={i === slideIdx}
          />
        ))}
      </View>
      <View style={styles.footer}>
        <Pressable
          onPress={handleOnPrev}
          disabled={isPrevDisabled}
          style={({pressed}) => [
            {
              opacity: pressed || isPrevDisabled ? 0.5 : 1.0,
            },
            styles.arrowBtn,
          ]}>
          <Text
            style={styles.arrowBtnText}
            accessibilityLabel="Go To Previous Item">
            ◂
          </Text>
        </Pressable>
        <Text>{'   '}</Text>
        <Pressable
          onPress={handleOnNext}
          disabled={isNextDisabled}
          style={({pressed}) => [
            {
              opacity: pressed || isNextDisabled ? 0.5 : 1.0,
            },
            styles.arrowBtn,
          ]}>
          <Text
            style={styles.arrowBtnText}
            accessibilityLabel="Go To Next Item">
            ▸
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    alignItems: 'center',
    paddingTop: 10,
  },
  indicator: {
    marginRight: 4,
    marginLeft: 4,
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  indicatorWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    bottom: 20,
  },
  arrowBtn: {},
  arrowBtnText: {
    fontSize: 42,
    fontWeight: '600',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 10,
  },
});
