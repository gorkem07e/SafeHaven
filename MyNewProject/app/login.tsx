import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Image, Linking, TouchableOpacity } from 'react-native';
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
      
      <Image source={require('@/assets/images/SafeHavenLogo2.png')} style={styles.logo} />
      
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

      <View style={styles.rowButtons}>
        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={() => Linking.openURL('https://safehaven.com/signup')}>
          <Text style={styles.buttonText}>Sign Up</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.contactUs}>
        <Button title="Contact Us" color="grey" onPress={() => Linking.openURL('https://safehaven.com/contactus')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'white' },

  input: { width: '80%', padding: 10, margin: 10, backgroundColor: 'gray', borderRadius: 5 },

  logo: {
    width: 300,             // Adjust width to your liking
    height: 200,            // Adjust height proportionally
    resizeMode: 'contain',  // Ensures it fits without distortion
    alignSelf: 'center',    // Center horizontally
    marginVertical: 0,
  },

  button: {
    flex:1,
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },

  rowButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 50,
    paddingHorizontal: 10,
  },

  contactUs:{
    marginBottom: 20,
  },
});
