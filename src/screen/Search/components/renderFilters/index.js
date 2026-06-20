import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {useDispatch} from 'react-redux';

const RenderFilters = ({
  item,
  index,
  toggleValue,
  setSelect,
  handleFilterClick,
}) => {
  const dispatch = useDispatch();

  return (
    <View
      style={[searchStyles.toggleWrap, {marginBottom: index === 6 ? 100 : 0}]}>
      <View style={searchStyles.titleWrap}>
        <Text style={searchStyles.title}>{item?.title}</Text>
        <TouchableOpacity
          onPress={() => {
            toggleValue(item?.id);
          }}
          style={[
            searchStyles.btnToggle,
            item.condition && searchStyles.isActive,
          ]}
        />
      </View>
      {item?.condition && (
        <View style={searchStyles.toggleContent}>
          {item?.tag === 'city_code' ? (
            <Dropdown
              label={select}
              data={countries}
              value={select}
              onSelect={value => {
                setSelect(value?.code_nm),
                  dispatch(hotelSearchCreators.citiesList(value?.comm_code));
              }}
              style={searchStyles.countryDrop}
            />
          ) : null}

          {item?.data?.map(item => {
            return (
              <TouchableOpacity
                disabled={item?.sId === 1 && !item?.cityCode ? true : false}
                onPress={() => handleFilterClick(item?.parentId, item?.sId)}
                style={[
                  searchStyles.btnOption,
                  {
                    backgroundColor: item?.status ? '#2c40ff' : '#fff',
                    borderColor: item?.status ? '#2c40ff' : '#d8d3d3',
                  },
                ]}>
                {item?.parentId === 1 ? (
                  <FastImage
                    source={
                      item?.status
                        ? require('../../../../assets/img/icon_star_white.png')
                        : require('../../../../assets/img/icon_star.png')
                    }
                    style={searchStyles.iconStar}
                  />
                ) : null}
                <Text
                  style={[
                    buttonStyles.font13,
                    {color: item?.status ? '#fff' : 'black'},
                  ]}>
                  {item?.title}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      )}
    </View>
  );
};

export default RenderFilters;
