import AsyncStorage from '@react-native-async-storage/async-storage';

export const asyncStorage = {
  /**
   * Save a key-value pair.
   */
  async set(key: string, value: any): Promise<void> {
    try {
      const stringValue = typeof value === 'string' ? value : JSON.stringify(value);
      await AsyncStorage.setItem(key, stringValue);
    } catch (error) {
      console.error(`AsyncStorage error setting key "${key}":`, error);
      throw error;
    }
  },

  /**
   * Retrieve a value and optionally parse it.
   */
  async get<T>(key: string): Promise<T | null> {
    try {
      const value = await AsyncStorage.getItem(key);
      if (!value) return null;
      try {
        return JSON.parse(value) as T;
      } catch {
        return value as unknown as T;
      }
    } catch (error) {
      console.error(`AsyncStorage error getting key "${key}":`, error);
      return null;
    }
  },

  /**
   * Delete a key.
   */
  async delete(key: string): Promise<void> {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      console.error(`AsyncStorage error deleting key "${key}":`, error);
      throw error;
    }
  },

  /**
   * Clear all items from AsyncStorage.
   */
  async clear(): Promise<void> {
    try {
      await AsyncStorage.clear();
    } catch (error) {
      console.error('AsyncStorage error clearing database:', error);
      throw error;
    }
  },
} as const;
export default asyncStorage;
