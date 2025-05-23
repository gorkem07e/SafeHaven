import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert,
  Linking,
} from 'react-native';
import { useRouter } from 'expo-router';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from "../firebaseConfig";


export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Hata', 'Email ve şifre boş olamaz!');
      return;
    }
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      console.log('Giriş başarılı:', userCredential.user);
      router.push('/Profile');
    } catch (error) {
      console.error(error);
      Alert.alert('Giriş hatası', 'Email veya şifre yanlış.');
    }
  };

  return (
    <View style={styles.container}>
      <Image
        source={require('@/assets/images/SafeHavenLogo-Solid.png')}
        style={styles.logo}
      />

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        keyboardType="email-address"
        autoCapitalize="none"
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

        <TouchableOpacity
          style={styles.button}
          onPress={() => Linking.openURL('https://safehaven.com/signup')}
        >
          <Text style={styles.buttonText}>Sign Up</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.contactUs}>
        <TouchableOpacity onPress={() => Linking.openURL('https://safehaven.com/contactus')}>
          <Text style={{ color: 'grey' }}>Contact Us</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#CCCCCC' },

  input: {
    width: '80%',
    padding: 10,
    margin: 10,
    backgroundColor: '#24293E',
    borderRadius: 10,
    color: '#F4F5FC',
  },

  logo: {
    width: 300,
    height: 200,
    resizeMode: 'contain',
    alignSelf: 'center',
    marginVertical: 0,
  },

  button: {
    backgroundColor: '#8EBBFF',
    padding: 15,
    borderRadius: 40,
    width: '40%',
    alignItems: 'center',
    marginHorizontal: 5,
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

  contactUs: {
    marginTop: 50,
    marginBottom: 20,
  },
});
