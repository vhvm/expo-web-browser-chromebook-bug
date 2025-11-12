import React, { useCallback } from 'react';
import { Button, View, Text, Alert } from 'react-native';
import * as WebBrowser from 'expo-web-browser';

export default function App() {
  const handleLogin = useCallback(async () => {
    try {
      const result = await WebBrowser.openAuthSessionAsync(
        'https://auth.expo.dev/login', // ✅ Safe public test endpoint
        'facilitronfit://auth' // redirect scheme declared in app.json
      );
      console.log('RESULT:', result);
      Alert.alert('Auth Result', JSON.stringify(result, null, 2));
    } catch (err) {
      console.error(err);
      Alert.alert('Error', String(err));
    }
  }, []);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
      }}
    >
      <Text style={{ marginBottom: 16, fontSize: 18, textAlign: 'center' }}>
        Expo WebBrowser Chromebook Bug Test
      </Text>
      <Button title="Start Auth Session" onPress={handleLogin} />
    </View>
  );
}
