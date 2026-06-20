import React from 'react';
import {StyleSheet, TouchableWithoutFeedback, View} from 'react-native';
import {Svg, Circle, Rect} from 'react-native-svg';

const VideoProgressBar = ({
  progress,
  progressColor,
  progressWidth,
  progressHeight,
  circleSize,
  circleColor,
  onSeek,
  onHandlePress,
}) => {
  return (
    <View style={{width: '100%', height: '100%'}}>
      <TouchableWithoutFeedback onPress={onHandlePress}>
        <Svg
          width={progressWidth}
          height={200}
          viewBox={`0 20 ${progressWidth} 100`}>
          <Rect
            x={10}
            y={progressHeight / 2 - progressHeight / 4}
            width={progressWidth}
            height={progressHeight / 2}
            fill="#ECECEC" // Replace this with any background color you want for the progress bar
          />
          <Rect
            x={0}
            y={progressHeight / 2 - progressHeight / 4}
            width={progressWidth * progress}
            height={progressHeight / 2}
            fill={progressColor} // Use the passed progressColor prop for the progress bar
          />
          <Circle
            cx={progressWidth * progress}
            cy={progressHeight / 2}
            r={8}
            fill={circleColor} // Use the passed circleColor prop for the small circle
          />
        </Svg>
      </TouchableWithoutFeedback>
    </View>
  );
};

export default VideoProgressBar;
