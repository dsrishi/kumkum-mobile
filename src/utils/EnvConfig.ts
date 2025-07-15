import { Platform, NativeModules } from 'react-native';
import Config from 'react-native-config';

// Android-specific config fallback
const { AndroidConfig } = NativeModules;

// Environment configuration that works in production Android builds
class EnvironmentConfig {
  private static instance: EnvironmentConfig;
  private configCache: { [key: string]: string } = {};

  private constructor() {}

  static getInstance(): EnvironmentConfig {
    if (!EnvironmentConfig.instance) {
      EnvironmentConfig.instance = new EnvironmentConfig();
    }
    return EnvironmentConfig.instance;
  }

  // Get config value with Android fallback
  get(key: string): string {
    // First try react-native-config
    const configValue = Config[key];
    
    // If react-native-config works, use it
    if (configValue && configValue !== '') {
      return configValue;
    }

    // For Android, try our custom native module as fallback
    if (Platform.OS === 'android' && AndroidConfig) {
      // Check cache first
      if (this.configCache[key]) {
        return this.configCache[key];
      }

      // Get from native module constants
      const androidValue = AndroidConfig[key];
      if (androidValue && androidValue !== '') {
        this.configCache[key] = androidValue;
        return androidValue;
      }
    }

    // Return empty string if nothing found
    console.warn(`Environment variable ${key} not found in any config source`);
    return '';
  }

  // Async method to get all config (useful for debugging)
  async getAllConfig(): Promise<{ [key: string]: string }> {
    const result: { [key: string]: string } = {};
    
    // Common environment variables
    const keys = [
      'SUPABASE_URL',
      'SUPABASE_ANON_KEY',
      'GRAPHQL_URL',
      'WEB_CLIENT_ID',
      'GOOGLE_API_KEY',
      'REKOGNITION_API',
      'APP_STORE_SHARED_SECRET'
    ];

    keys.forEach(key => {
      result[key] = this.get(key);
    });

    return result;
  }

  // Method to check if Android native config is available
  isAndroidConfigAvailable(): boolean {
    return Platform.OS === 'android' && AndroidConfig !== null && AndroidConfig !== undefined;
  }

  // Method to check config source for debugging
  getConfigSource(key: string): 'react-native-config' | 'android-native' | 'not-found' {
    const configValue = Config[key];
    if (configValue && configValue !== '') {
      return 'react-native-config';
    }

    if (Platform.OS === 'android' && AndroidConfig && AndroidConfig[key]) {
      return 'android-native';
    }

    return 'not-found';
  }
}

// Export singleton instance
export const EnvConfig = EnvironmentConfig.getInstance();

// Export individual config getters for easy migration
export default {
  SUPABASE_URL: EnvConfig.get('SUPABASE_URL'),
  SUPABASE_ANON_KEY: EnvConfig.get('SUPABASE_ANON_KEY'),
  GRAPHQL_URL: EnvConfig.get('GRAPHQL_URL'),
  WEB_CLIENT_ID: EnvConfig.get('WEB_CLIENT_ID'),
  GOOGLE_API_KEY: EnvConfig.get('GOOGLE_API_KEY'),
  REKOGNITION_API: EnvConfig.get('REKOGNITION_API'),
  APP_STORE_SHARED_SECRET: EnvConfig.get('APP_STORE_SHARED_SECRET'),
};
