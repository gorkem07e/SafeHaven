import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Image, Linking, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebaseConfig';
import { LanguageSwitch } from '@/Components/LanguageSwitch';
import { useLanguage } from '@/i18n/LanguageContext';
import { getAuthErrorKey } from '@/i18n/authErrors';

export default function LoginScreen() {
  const router = useRouter();
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push('/Profile'); // Redirect after a successful login
    } catch (error) {
      Alert.alert(t('login.failed'), t(getAuthErrorKey(error)));
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.languageSwitch}>
        <LanguageSwitch />
      </View>

      <Image source={require('@/assets/images/SafeHavenLogo-Solid.png')} style={styles.logo} />

      <TextInput
        placeholder={t('field.email')}
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        keyboardType="email-address"
        autoCapitalize="none"
        placeholderTextColor="#888"
      />

      <TextInput
        placeholder={t('field.password')}
        value={password}
        onChangeText={setPassword}
        style={styles.input}
        secureTextEntry
        placeholderTextColor="#888"
      />

      <View style={styles.rowButtons}>
        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>{t('login.submit')}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={() => router.push('/SignUp')}>
          <Text style={styles.buttonText}>{t('login.signUp')}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.contactUs}>
        <Button title={t('login.contactUs')} color="grey" onPress={() => Linking.openURL('https://safehaven.com/contactus')} />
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
    justifyContent: 'center',
    width: '100%',
    marginTop: 50,
    paddingHorizontal: 10,
  },

  languageSwitch: {
    position: 'absolute',
    top: 50,
    right: 20,
    zIndex: 10,
  },

  contactUs:{
    marginTop: 50,
    marginBottom: 20,
    color: '#F4F5FC'
  },
});
