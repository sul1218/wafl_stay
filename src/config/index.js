import Config from 'react-native-config-encrypted';
import ConfigProvider from 'react-native-config';

Config.configure({
  key: 'ADSINSE1239IAFDKASDF',
  provider: ConfigProvider,
});

export const BASE_URL = Config.get('API_BASE_URL', false);
//export const BASE_URL = 'http://192.168.0.83:4005/api';
export const ACCESS_KEY = Config.get('API_ACCESS_KEY', false);
export const SECRET_KEY = Config.get('API_SECRET_KEY', false);
