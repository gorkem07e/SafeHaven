import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function LoginScreen() {
  const router = useRouter();
  const [idNumber, setIdNumber] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (idNumber === '12345678900' && password === 'password') {
      router.push('/Map'); // Navigate to Map screen
    } else {
      alert('Invalid ID or Password');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>SafeHaven</Text>
      
      <TextInput
        placeholder="ID Number"
        value={idNumber}
        onChangeText={setIdNumber}
        style={styles.input}
        keyboardType="numeric"
      />

      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        style={styles.input}
        secureTextEntry
      />

      <Button title="Login" onPress={handleLogin} />
      <Button title="Login with e-Devlet" onPress={() => alert('e-Devlet login coming soon!')} />
      <Button title="Sign Up" onPress={() => alert('Signup coming soon!')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f5f5f5' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  input: { width: '80%', padding: 10, margin: 10, backgroundColor: 'white', borderRadius: 5 },
});
