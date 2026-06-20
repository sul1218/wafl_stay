export const updateFilter = (filters, setFilters, cities) => {
  const updatedFilters = filters.map(filter => {
    if (filter.tag === 'city_code') {
      return {
        ...filter,
        data: cities.map((item, index) => ({
          sId: index + 1,
          title: item.code_nm,
          cityCode: item.comm_code,
          parentId: 4,
          status: false,
        })),
      };
    } else {
      return filter;
    }
  });
  setFilters(updatedFilters);
};

export const addChild = (roomId, setRoomsState) => {
  setRoomsState(prevRooms => {
    return prevRooms.map(room => {
      if (room?.id === roomId) {
        let newChildNumber = room?.childs?.length + 1;
        let newChild = {
          roomId: roomId,
          childNumber: newChildNumber,
          age: 1,
        };
        let newChilds = [...room?.childs, newChild];
        return {
          ...room,
          childs: newChilds,
        };
      }
      return room;
    });
  });
};

export const addRooms = (rooms, setRoomsState) => {
  let prevRoomData = [...rooms];
  let newRoomData = {
    id: rooms.length + 1,
    roomNumber: rooms?.length + 1,
    adult: 2,
    childs: [],
  };
  prevRoomData.push(newRoomData);
  setRoomsState(prevRoomData);
};

export const deleteChild = (roomId, setRoomsState) => {
  setRoomsState(prevRooms => {
    return prevRooms.map(room => {
      if (room?.id === roomId) {
        let newChilds = [...room?.childs];
        newChilds.pop();
        return {
          ...room,
          childs: newChilds,
        };
      }
      return room;
    });
  });
};

export const handleAdults = ({id, type, setRoomsState}) => {
  setRoomsState(prevRooms => {
    return prevRooms.map(room => {
      if (room?.id === id) {
        return {
          ...room,
          adult:
            type == '+'
              ? room?.adult + 1
              : room?.adult === 1
              ? 1
              : room?.adult - 1,
        };
      }
      return room;
    });
  });
};

export const updateChildAge = (roomId, childNumber, age, setRoomsState) => {
  setRoomsState(prevRooms => {
    return prevRooms.map(room => {
      if (room?.id === roomId) {
        let newChilds = room?.childs?.map(child => {
          if (child?.childNumber === childNumber) {
            return {...child, age};
          }
          return child;
        });
        return {
          ...room,
          childs: newChilds,
        };
      }
      return room;
    });
  });
};

export function compileRoomData(data) {
  const result = [];
  data.forEach(room => {
    const ageCounts = {};
    room.childs.forEach(child => {
      const age = child.age.toString();
      if (age in ageCounts) {
        ageCounts[age]++;
      } else {
        ageCounts[age] = 1;
      }
    });
    const compiledRoom = {
      adult: room.adult,
    };
    Object.entries(ageCounts).forEach(([age, count]) => {
      compiledRoom[age] = count;
    });
    result.push(compiledRoom);
  });
  return result;
}

export const handleToggle = (id, toggles, setToggles) => {
  if (toggles.includes(id)) {
    setToggles(toggles.filter(fill => fill !== id));
  } else {
    setToggles([...toggles, id]);
  }
};

export const handleSelectedFilter = (
  subId,
  mainId,
  selectedFilter,
  setSelectedFilter,
  data_type,
  values,
) => {
  // Check if values are "ALL" or "전체"
  const isAllValues = values === 'ALL' || values === '전체';
  if (isAllValues) {
    // if (selectedFilterArr.includes()){

    // }
    // If values are "ALL" or "전체", remove objects with the same mainId and val not equal to "ALL" or "전체"
    const updatedFilter = selectedFilter.filter(item => {
      return (
        item.main_id !== mainId ||
        (item.main_id === mainId && (item.val === 'ALL' || item.val === '전체'))
      );
    });

    // Add the object with "ALL" or "전체" values
    if (!updatedFilter.length) {
      setSelectedFilter([
        ...updatedFilter,
        {sub_Id: mainId + subId, main_id: mainId, value: subId, val: values},
      ]);
    } else {
      const existingItemIndex = selectedFilter.findIndex(
        item => item.sub_Id === mainId + subId,
      );

      if (existingItemIndex !== -1) {
        // If sub_Id exists, remove it from the array
        const updatedFilter = selectedFilter.filter(
          (item, index) => index !== existingItemIndex,
        );
        setSelectedFilter(updatedFilter);
      } else {
        setSelectedFilter([
          ...updatedFilter,
          {
            sub_Id: mainId + subId,
            main_id: mainId,
            value: subId,
            val: values,
          },
        ]);
      }
    }
    ///
  } else {
    // If values are not "ALL" or "전체", perform the existing logic

    const existingItem = selectedFilter.find(item => item?.main_id === mainId);
    const existingItemIndex = selectedFilter.findIndex(
      item => item.sub_Id === mainId + subId,
    );
    if (existingItemIndex !== -1) {
      // If sub_Id exists, remove it from the array
      const updatedFilter = selectedFilter.filter(
        (item, index) => index !== existingItemIndex,
      );
      setSelectedFilter(updatedFilter);
    } else if (existingItem && data_type === 'radio') {
      const updatedFilter = selectedFilter.map(item => {
        if (item.main_id === mainId) {
          return {...item, sub_Id: mainId + subId, value: subId, val: values};
        }
        return item;
      });
      setSelectedFilter(updatedFilter);
    } else {
      setSelectedFilter([
        ...selectedFilter,
        {sub_Id: mainId + subId, main_id: mainId, value: subId, val: values},
      ]);
    }
  }
};

export const getNextFiveDays = maxDays => {
  const dates = [];

  for (let i = 0; i < maxDays; i++) {
    const currentDate = new Date();
    currentDate.setDate(currentDate.getDate() + i + 1);

    const year = currentDate.getFullYear();
    const month = String(currentDate.getMonth() + 1).padStart(2, '0');
    const day = String(currentDate.getDate()).padStart(2, '0');

    const formattedDate = `${year}-${month}-${day}`;
    dates.push(formattedDate);
  }

  return dates;
};

export const delRooms = (id, setRoomsState) => {
  setRoomsState(prevState => {
    return prevState.filter(obj => obj.id !== id);
  });
};
import DeviceInfo from 'react-native-device-info';

export const getUniqueId = async () => {
  try {
    const uniqueId = await DeviceInfo.getUniqueId();
    return uniqueId;
  } catch (error) {
    console.log('Error retrieving unique ID:', error);
    return null;
  }
};
