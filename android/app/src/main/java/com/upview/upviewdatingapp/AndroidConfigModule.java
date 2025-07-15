package com.upview.upviewdatingapp;

import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.Promise;
import java.util.Map;
import java.util.HashMap;

public class AndroidConfigModule extends ReactContextBaseJavaModule {

    private static final String MODULE_NAME = "AndroidConfig";

    public AndroidConfigModule(ReactApplicationContext reactContext) {
        super(reactContext);
    }

    @Override
    public String getName() {
        return MODULE_NAME;
    }

    @Override
    public Map<String, Object> getConstants() {
        final Map<String, Object> constants = new HashMap<>();
        
        // Add all your environment variables here
        constants.put("SUPABASE_URL", BuildConfig.SUPABASE_URL);
        constants.put("SUPABASE_ANON_KEY", BuildConfig.SUPABASE_ANON_KEY);
        constants.put("GRAPHQL_URL", BuildConfig.GRAPHQL_URL);
        constants.put("WEB_CLIENT_ID", BuildConfig.WEB_CLIENT_ID);
        constants.put("GOOGLE_API_KEY", BuildConfig.GOOGLE_API_KEY);
        constants.put("REKOGNITION_API", BuildConfig.REKOGNITION_API);
        constants.put("APP_STORE_SHARED_SECRET", BuildConfig.APP_STORE_SHARED_SECRET);
        
        return constants;
    }

    @ReactMethod
    public void getConfig(Promise promise) {
        try {
            Map<String, Object> config = getConstants();
            promise.resolve(config);
        } catch (Exception e) {
            promise.reject("CONFIG_ERROR", "Failed to get configuration", e);
        }
    }
}
