import React, {useEffect, useState, useCallback, useRef} from 'react';
import {
  FlatList,
  StyleSheet,
  View,
  TouchableOpacity,
  Text,
  Pressable,
} from 'react-native';
import buttonStyles from '../../assets/styles/button';
import FastImage from 'react-native-fast-image';

export default function Carousel({
  data,
  slideWidth,
  gap,
  offset,
  positionType,
  isNavigation,
  ...props
}) {
  const [slideIdx, setSlideIdx] = useState(0);
  const itemSize = {width: slideWidth, marginHorizontal: gap / 2};
  const currentIndex = useRef(0);
  const flatListRef = useRef();
  const [isNextDisabled, setIsNextDisabled] = useState(false);
  const [isPrevDisabled, setIsPrevDisabled] = useState(false);
  function renderItem({item}) {
    return (
      <TouchableOpacity style={itemSize}>{props.children}</TouchableOpacity>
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
      setIsNextDisabled(currentIndex.current === data.length);
      setIsPrevDisabled(currentIndex.current === 1);
    },
    [data],
  );
  const handleOnPrev = () => {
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

  const onViewableItemsChanged = info => {
    setIsNextDisabled(currentIndex.current === data?.length);
    setIsPrevDisabled(currentIndex.current === 1);
  };
  const viewabilityConfigCallbackPairs = useRef([{onViewableItemsChanged}]);

  return (
    <View>
      <FlatList
        ref={flatListRef}
        automaticallyAdjustContentInsets={false}
        contentContainerStyle={{
          paddingHorizontal: positionType,
        }}
        data={data}
        decelerationRate="fast"
        horizontal
        keyExtractor={(item, idx) => `slide_${idx}`}
        onScroll={onScroll}
        renderItem={renderItem}
        snapToInterval={slideWidth + gap}
        snapToAlignment="start"
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        // onViewableItemsChanged={handleOnViewableItemsChanged}
        viewabilityConfigCallbackPairs={viewabilityConfigCallbackPairs.current}
      />
      {isNavigation && (
        <View style={[buttonStyles.btnSlide, buttonStyles.btnSlideMain]}>
          <Pressable
            onPress={handleOnPrev}
            disabled={isPrevDisabled}
            style={({pressed}) => [
              {
                opacity: pressed || isPrevDisabled ? 0.5 : 1.0,
              },
              buttonStyles.btnSlidePrev,
            ]}>
            <FastImage
              source={require('../../assets/img/icon_slide_prev.png')}
              style={buttonStyles.iconSlide}
            />
          </Pressable>
          <Pressable
            onPress={handleOnNext}
            disabled={isNextDisabled}
            style={({pressed}) => [
              {
                opacity: pressed || isNextDisabled ? 0.5 : 1.0,
              },
              buttonStyles.btnSlideNext,
            ]}>
            <FastImage
              source={require('../../assets/img/icon_slide_next.png')}
              style={buttonStyles.iconSlide}
            />
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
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
});
