import React from 'react';
import {View, StyleSheet, Text} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import {Var} from '../../../../assets/styles/var';

export default function StarRating({ type, rating, maxRating, color, style}) {
  // Variables
  const numRating = Number(rating);
  const numMaxRating = Number(maxRating);
  const stars = [];

  // Render Stars
  for (let i = 1; i <= numMaxRating; i++) {
    stars.push(
      <View key={i} style={{marginRight: type === 'main' ? 2 : 7}}>
        {numRating >= i ? (
          <View>
            <Icon name="star" color={color} size={type === 'main' ? 14 : 24} />
            {/* <StarFullDark /> */}
          </View>
        ) : numRating + 0.1 === i ||
          numRating + 0.2 === i ||
          numRating + 0.3 === i ||
          numRating + 0.4 === i ||
          numRating + 0.5 === i ||
          numRating + 0.6 === i ||
          numRating + 0.7 === i ||
          numRating + 0.8 === i ||
          numRating + 0.9 === i ? (
          <View>
            <View>
              <Icon name="star-o" color={color} size={type === 'main' ? 14 : 24} />
              {/* <StarFullLight /> */}
            </View>
            <View style={{position: 'absolute'}}>
              <Icon name="star-half-o" color={color} size={type === 'main' ? 14 : 24} />
              {/* <StarHalf /> */}
            </View>
          </View>
        ) : (
          <View>
            <Icon name="star-o" color={color} size={14} />
            {/* <StarFullLight /> */}
          </View>
        )}
      </View>,
    );
  }

  return <View style={[styles.container, style]}>{stars}</View>;
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomColor: Var.skyblue,
    paddingBottom: 1.5,
    
    // width : '10%',  // 스크린 가로 크기 100%
    // height : '10%', // 스크린 세로 크기 50%
    // top : '30%',  // 스크린 세로 크기의 30% 만큼 0에서부터 이동 
  },
});
