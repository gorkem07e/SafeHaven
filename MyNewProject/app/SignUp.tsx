import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { auth, db } from "../firebaseConfig";
import { createUserWithEmailAndPassword, prodErrorMap, signInWithEmailAndPassword } from 'firebase/auth'
import { doc, setDoc } from 'firebase/firestore';

export default function SignUpScreen() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [idNumber, setIdNumber] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleCreateAccount = async () => {
    try {
      // Kullanıcıyı Firebase Authentication'a kaydet
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      console.log("Kullanıcı Kaydı Başarılı:", user);

      // Firestore'a kullanıcı bilgilerini kaydet
      await setDoc(doc(db, 'Users', user.uid), {
        email: email,
        createdAt: new Date(), // İsteğe bağlı: Kayıt tarihini ekleyebilirsiniz
      });

      router.replace('/login');
    } catch (err) {
      console.log(err)
      alert('Sign in failed: ' + err);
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
        placeholder="Name"
        value={name}
        onChangeText={setName}
        style={styles.input}
        placeholderTextColor="#aaa"
      />
      <TextInput
        placeholder="Surname"
        value={surname}
        onChangeText={setSurname}
        style={styles.input}
        placeholderTextColor="#aaa"
      />
      <TextInput
        placeholder="ID Number"
        value={idNumber}
        onChangeText={setIdNumber}
        keyboardType="numeric"
        style={styles.input}
        placeholderTextColor="#aaa"
      />
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        placeholderTextColor="#aaa"
      />
      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
        placeholderTextColor="#aaa"
      />

      {/* ✅ Submit Button */}
      <TouchableOpacity style={styles.button} onPress={handleCreateAccount}>
        <Text style={styles.buttonText}>Create Account</Text>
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
    backgroundColor: '#2b3d50',
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
    color: '#F4F5FC',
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