// storage.js
import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY_USER = '@user';

export const saveUser = async (user) => {
  try {
    await AsyncStorage.setItem(KEY_USER, JSON.stringify(user));
  } catch (e) {
    console.log('Error saveUser', e);
  }
};

export const getUser = async () => {
  try {
    const json = await AsyncStorage.getItem(KEY_USER);
    return json ? JSON.parse(json) : null;
  } catch (e) {
    console.log('Error getUser', e);
    return null;
  }
};

export const clearUser = async () => {
  try {
    await AsyncStorage.removeItem(KEY_USER);
  } catch (e) {
    console.log('Error clearUser', e);
  }
};
