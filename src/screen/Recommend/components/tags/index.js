import {View, Text, TouchableOpacity} from 'react-native';
import React from 'react';

const Tags = ({tag, selectedTag, setSelectedTag}) => {
  return (
    <TouchableOpacity
      onPress={() => setSelectedTag(tag)}
      style={{
        borderWidth: 1,
        borderColor: selectedTag === tag ? '#2e3ffe' : '#D3D3D3',
        marginRight: 12,
        borderRadius: 10,
        paddingHorizontal: 14,
        paddingVertical: 8,
        backgroundColor: selectedTag === tag ? '#2e3ffe' : null,
      }}>
      <Text style={{color: '#fff', fontSize: 14}}>#{tag}</Text>
    </TouchableOpacity>
  );
};

export default Tags;
