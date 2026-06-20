import FontAwesome from 'react-native-vector-icons/FontAwesome';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Entypo from 'react-native-vector-icons/Entypo';
import Ionicons from 'react-native-vector-icons/Ionicons';

export const LANGUAGES = t => {
  return [
    {code: 'en', label: 'English'},
    {code: 'ko', label: 'Korean'},
  ];
};

export const Icons = t => {
  return [
    {
      id: 1,
      title: t('common:internet'),
      icon: <FontAwesome5 name="wifi" size={15} color="#000" />,
    },
    {
      id: 2,
      title: t('common:foodDrink'),
      icon: (
        <MaterialCommunityIcons
          name="silverware-fork-knife"
          size={20}
          color="#000"
        />
      ),
    },
    {
      id: 3,
      title: t('common:outDoors'),
      icon: (
        <MaterialCommunityIcons name="garage-open" size={25} color="#000" />
      ),
    },
    {
      id: 4,
      title: t('common:parkingTransportation'),
      icon: <FontAwesome5 name="parking" size={20} color="#000" />,
    },
    {
      id: 5,
      title: t('common:spa'),
      icon: <MaterialCommunityIcons name="spa" size={20} color="#000" />,
    },
    {
      id: 6,
      title: t('common:thingsDo'),
      icon: (
        <MaterialCommunityIcons name="tooltip-check" size={20} color="#000" />
      ),
    },
    {
      id: 7,
      title: t('common:accessibility'),
      icon: <MaterialCommunityIcons name="devices" size={20} color="#000" />,
    },
    {
      id: 8,
      title: t('common:familyFriendly'),
      icon: <MaterialIcons name="family-restroom" size={20} color="#000" />,
    },
    {
      id: 9,
      title: t('common:conveniences'),
      icon: <Entypo name="layers" size={20} color="#000" />,
    },
    {
      id: 10,
      title: t('common:guestServices'),
      icon: <MaterialIcons name="home-repair-service" size={20} color="#000" />,
    },
    {
      id: 11,
      title: t('common:businessServices'),
      icon: <MaterialIcons name="home-repair-service" size={20} color="#000" />,
    },
    {
      id: 12,
      title: t('common:bathRoom'),
      icon: <FontAwesome5 name="bath" size={20} color="#000" />,
    },
    {
      id: 13,
      title: t('common:bedRoom'),
      icon: <Ionicons name="bed" size={20} color="#000" />,
    },
    {
      id: 99,
      title: t('common:eetc'),
      icon: (
        <MaterialCommunityIcons
          name="perspective-more"
          size={20}
          color="#000"
        />
      ),
    },
  ];
};

export const excepTabs = [
  'HDetail',
  'HReserve',
  'FeedVideo',
  'Gallery',
  'FeedVideoMain',
  'FeedVideoActivity',
  'HDetailFeed',
  'HDetailActivity',
  'HReserveFeed',
  'HReserveActivity',
  'Mypage',
  'FeedVideoReserve',
  'ReserveHDetail',
  'ReserveHReserve',
];
