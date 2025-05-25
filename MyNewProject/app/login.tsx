import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Image, Linking, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

export default function LoginScreen() {
  const router = useRouter();
  const [idNumber, setIdNumber] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (idNumber === '12345678900' && password === 'password') {
      router.push('/Profile'); // Navigate to Map screen
    } else {
      alert('Invalid ID or Password');
    }
  };
 

  return (
    <View style={styles.container}>
      
      <Image source={require('@/assets/images/SafeHavenLogo-Solid.png')} style={styles.logo} />
      
      <TextInput
        placeholder="Email"
        value={idNumber}
        onChangeText={setIdNumber}
        style={styles.input}
        keyboardType="numeric"
        placeholderTextColor="#aaa"
      />

      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        style={styles.input}
        secureTextEntry
        placeholderTextColor="#aaa"
      />

      <View style={styles.rowButtons}>
        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={() => router.push('/SignUp')}>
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
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#CCCCCC' },

  input: { width: '80%', padding: 10, margin: 10, backgroundColor: '#F4F5FC', borderRadius: 10, color: 'black' },

  logo: {
    width: 300,             
    height: 200,            
    resizeMode: 'contain',  
    alignSelf: 'center',    
    marginVertical: 0,
  },

  button: {
    backgroundColor: '#bb3a40',
    padding: 15,
    borderRadius: 40,
    width: '40%',
    alignItems: 'center',

  },
  
  buttonText: {
    color: '#F4F5FC',
    fontSize: 16,
    fontWeight: 'bold',
  },

  rowButtons: {
    flexDirection: 'row',
    
    marginTop: 50,
    paddingHorizontal: 10,
  },

  contactUs:{
    marginTop: 50,
    marginBottom: 20,
    color: '#F4F5FC'
  },
});
