import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { EnvConfig } from '../utils/EnvConfig';

/**
 * Component to test and verify environment configuration
 * This can be temporarily added to your app to verify the setup
 */
const ConfigTester: React.FC = () => {
  const [configData, setConfigData] = useState<{ [key: string]: string }>({});
  const [configSources, setConfigSources] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    const testConfig = async () => {
      // Get all config values
      const allConfig = await EnvConfig.getAllConfig();
      setConfigData(allConfig);

      // Get config sources for debugging
      const sources: { [key: string]: string } = {};
      Object.keys(allConfig).forEach(key => {
        sources[key] = EnvConfig.getConfigSource(key);
      });
      setConfigSources(sources);
    };

    testConfig();
  }, []);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Environment Configuration Test</Text>
      
      <Text style={styles.subtitle}>Android Config Available: {EnvConfig.isAndroidConfigAvailable() ? '✅ Yes' : '❌ No'}</Text>
      
      <Text style={styles.subtitle}>Configuration Values:</Text>
      {Object.entries(configData).map(([key, value]) => (
        <View key={key} style={styles.configItem}>
          <Text style={styles.configKey}>{key}:</Text>
          <Text style={styles.configValue}>
            {value ? '✅ Loaded' : '❌ Missing'} 
            {value && ` (${value.substring(0, 10)}...)`}
          </Text>
          <Text style={styles.configSource}>
            Source: {configSources[key]}
          </Text>
        </View>
      ))}
      
      <Text style={styles.note}>
        Note: This component is for testing only. Remove it before production.
      </Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
    marginVertical: 10,
  },
  configItem: {
    backgroundColor: 'white',
    padding: 15,
    marginVertical: 5,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
  },
  configKey: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  configValue: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  configSource: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
    fontStyle: 'italic',
  },
  note: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
    marginTop: 20,
    fontStyle: 'italic',
  },
});

export default ConfigTester;
