# Android Environment Variables Setup Guide

This guide will help you set up environment variables for Android production builds when `react-native-config` is not working.

## What was implemented

1. **Android BuildConfig Fields**: Added environment variables as BuildConfig fields in `android/app/build.gradle`
2. **Native Android Module**: Created `AndroidConfigModule.java` to expose BuildConfig values to React Native
3. **Environment Config Utility**: Created `src/utils/EnvConfig.ts` that tries `react-native-config` first, then falls back to the Android native module
4. **Properties File**: Created `android/env.properties` for storing environment variables

## Setup Instructions

### 1. Configure Environment Variables

Edit the file `android/env.properties` and add your actual environment variable values:

```properties
# Supabase Configuration
SUPABASE_URL=your_actual_supabase_url_here
SUPABASE_ANON_KEY=your_actual_supabase_anon_key_here

# GraphQL Configuration
GRAPHQL_URL=your_actual_graphql_url_here

# Google Configuration
WEB_CLIENT_ID=your_actual_web_client_id_here
GOOGLE_API_KEY=your_actual_google_api_key_here

# AWS Configuration
REKOGNITION_API=your_actual_rekognition_api_here

# App Store Configuration
APP_STORE_SHARED_SECRET=your_actual_app_store_shared_secret_here
```

### 2. Alternative: Use Environment Variables

Instead of the properties file, you can also set environment variables in your build environment:

```bash
export SUPABASE_URL="your_actual_supabase_url_here"
export SUPABASE_ANON_KEY="your_actual_supabase_anon_key_here"
# ... etc
```

### 3. Build Your App

Build your Android app as usual:

```bash
cd android
./gradlew assembleRelease
```

Or using React Native CLI:

```bash
npx react-native run-android --variant=release
```

## How It Works

1. **Development**: Uses `react-native-config` as usual
2. **Production Android**: When `react-native-config` fails, automatically falls back to the Android native module
3. **iOS**: Continues to use `react-native-config` (unchanged)

## Verification

You can verify the setup is working by checking the config source:

```typescript
import { EnvConfig } from '../utils/EnvConfig';

// Check which source is being used
console.log('Config source for SUPABASE_URL:', EnvConfig.getConfigSource('SUPABASE_URL'));

// Get all config values
EnvConfig.getAllConfig().then(config => {
  console.log('All config values:', config);
});
```

## Security Notes

- The `android/env.properties` file is added to `.gitignore` to prevent committing sensitive data
- Never commit actual environment variable values to your repository
- Use different values for development, staging, and production environments

## Troubleshooting

### 1. BuildConfig Not Found
If you get "BuildConfig not found" errors, make sure you've added the environment variables to `android/env.properties` or as system environment variables.

### 2. Module Not Found
If you get "AndroidConfig module not found", make sure you've built the Android app at least once after adding the native module.

### 3. Values Not Loading
Check the Android build logs to ensure the environment variables are being read correctly during the build process.

### 4. iOS Still Working
This solution only affects Android. iOS will continue to use `react-native-config` as before.

## Migration from react-native-config

All your existing files have been updated to use the new `EnvConfig` utility. The changes are:

- `src/api/Supabase.ts` ✅
- `src/api/ApolloClient.ts` ✅  
- `src/services/supabase/SupabaseAuth.ts` ✅
- `src/helpers/LocationHelper/LocationHelper.ts` ✅
- `src/services/AWSRekognition/awsRekognition.ts` ✅
- `src/components/pages/PremiumScreen/index.tsx` ✅
- `src/components/ui/atoms/DTextInput/index.tsx` ✅

No further code changes are needed in your existing files.
