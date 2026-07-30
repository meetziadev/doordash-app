import * as SecureStore from 'expo-secure-store';

export const secureStore = {
  /**
   * Save a key-value pair securely.
   */
  async set(key: string, value: string): Promise<void> {
    try {
      await SecureStore.setItemAsync(key, value);
    } catch (error) {
      console.error(`SecureStore error setting key "${key}":`, error);
      throw error;
    }
  },

  /**
   * Retrieve a securely saved value.
   */
  async get(key: string): Promise<string | null> {
    try {
      return await SecureStore.getItemAsync(key);
    } catch (error) {
      console.error(`SecureStore error getting key "${key}":`, error);
      return null;
    }
  },

  /**
   * Delete a securely saved key.
   */
  async delete(key: string): Promise<void> {
    try {
      await SecureStore.deleteItemAsync(key);
    } catch (error) {
      console.error(`SecureStore error deleting key "${key}":`, error);
      throw error;
    }
  },
} as const;
