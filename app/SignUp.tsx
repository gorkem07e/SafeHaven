import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { auth, db } from "../firebaseConfig";
import { createUserWithEmailAndPassword, prodErrorMap, signInWithEmailAndPassword } from 'firebase/auth'
import { doc, setDoc } from 'firebase/firestore';
import { useLanguage } from '@/i18n/LanguageContext';
import { getAuthErrorKey } from '@/i18n/authErrors';

export default function SignUpScreen() {
  const router = useRouter();
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleCreateAccount = async () => {
    try {
      // Register the user with Firebase Authentication
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      console.log("User registered:", user.uid);

      // Save the user's details to Firestore
      await setDoc(doc(db, 'Users', user.uid), {
        fullName: `${name.trim()} ${surname.trim()}`.trim(),
        email: email,
        createdAt: new Date(),
      });

      router.replace('/login');
    } catch (err) {
      console.log(err)
      Alert.alert(t('signUp.failed'), t(getAuthErrorKey(err)));
    }
  }


  return (
    <View style={styles.container}>

      {/* 🔙 Back Button */}
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={24} color="#bb3a40" />
      </TouchableOpacity>

      <Image source={require('@/assets/images/SafeHavenLogo-Solid.png')} style={styles.logo} />

      {/* 🔐 Input Fields */}
      <TextInput
        placeholder={t('field.name')}
        value={name}
        onChangeText={setName}
        style={styles.input}
        placeholderTextColor="#aaa"
      />
      <TextInput
        placeholder={t('field.surname')}
        value={surname}
        onChangeText={setSurname}
        style={styles.input}
        placeholderTextColor="#aaa"
      />
      <TextInput
        placeholder={t('field.email')}
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        placeholderTextColor="#aaa"
      />
      <TextInput
        placeholder={t('field.password')}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
        placeholderTextColor="#aaa"
      />

      {/* ✅ Submit Button */}
      <TouchableOpacity style={styles.button} onPress={handleCreateAccount}>
        <Text style={styles.buttonText}>{t('signUp.submit')}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 20, 
    backgroundColor: '#CCCCCC', 
    justifyContent: 'center' 
  },

  logo: {
    width: 300,             
    height: 200,            
    resizeMode: 'contain',  
    alignSelf: 'center',    
    marginVertical: 0,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    alignSelf: 'center',
    color: '#2b3d50',
  },

  input: {
    backgroundColor: '#F4F5FC',
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
    color: '#BLACK',
  },

  button: {
    backgroundColor: '#bb3a40',
    padding: 15,
    borderRadius: 40,
    alignItems: 'center',
    marginTop: 20,
  },

  buttonText: {
    color: '#F4F5FC',
    fontSize: 16,
    fontWeight: 'bold',
  },

  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    padding: 8,
    zIndex: 10,
  },
});