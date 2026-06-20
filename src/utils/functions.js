export const NumbersWithCommas = string => {
  const result = Number(string).toLocaleString();
  return result;
};

export function cutStringAfterT(dateTimeString) {
  const parts = dateTimeString?.split('T');
  if (parts?.length === 2) {
    return parts[0]; // This will return the date part (e.g., '2023-10-30')
  } else {
    return dateTimeString; // Return the original string if 'T' is not found.
  }
}

export const createGrouping = (roomsFacilities, icons) => {
  const newArray = [];

  const groupedRoomsFacilities =
    roomsFacilities &&
    roomsFacilities?.reduce((acc, facility) => {
      const groupId = facility.group_id;

      if (!acc[groupId]) {
        acc[groupId] = [];
      }

      acc[groupId].push(facility);
      return acc;
    }, {});

  for (const groupId in groupedRoomsFacilities) {
    const mainId = parseInt(groupId);
    const matchingIcon = icons.find(icon => icon.id === mainId);

    if (matchingIcon) {
      const groupFacilities = groupedRoomsFacilities[groupId];
      const groupData = groupFacilities.map(facility => ({
        id: facility.id,
        name: facility.name,
      }));

      newArray.push({
        mainId,
        title_en: matchingIcon.title,
        icon: matchingIcon.icon,
        groups: groupData,
      });
    }
  }

  return newArray;
};

export const emptyFn = () => {};
