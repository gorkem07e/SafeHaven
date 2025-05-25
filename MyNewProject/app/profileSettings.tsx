import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function SettingsScreen() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: 'John',
    surname: 'Doe',
    age: '30',
    sex: 'Male',
    bloodType: 'O Rh+',
    diseases: 'None',
    email: 'john@example.com',
    password: '',
  });

  const handleChange = (key: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    if (!formData.password) {
      Alert.alert('Confirmation Required', 'Please enter your password to save changes.');
      return;
    }

    // Simulate saving process (you would send data to API here)
    Alert.alert('Saved', `Your info has been updated:\n\n${JSON.stringify(formData, null, 2)}`);
    router.back();
  };

  return (
    <View style={styles.container}>
      {/* Back Button */}
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#bb3a40" />
       </TouchableOpacity>

      <Text style={styles.title}>Edit Profile</Text>

      {/* Inputs */}
      <ScrollSection label="Name" value={formData.name} onChangeText={(v: string) => handleChange('name', v)} />
      <ScrollSection label="Surname" value={formData.surname} onChangeText={(v: string) => handleChange('surname', v)} />
      <ScrollSection label="Age" value={formData.age} onChangeText={(v: string) => handleChange('age', v)} keyboardType="numeric" />
      <ScrollSection label="Sex" value={formData.sex} onChangeText={(v: string) => handleChange('sex', v)} />
      <ScrollSection label="Blood Type" value={formData.bloodType} onChangeText={(v: string) => handleChange('bloodType', v)} />
      <ScrollSection label="Diseases" value={formData.diseases} onChangeText={(v: string) => handleChange('diseases', v)} />
      <ScrollSection label="Email" value={formData.email} onChangeText={(v: string) => handleChange('email', v)} keyboardType="email-address" />

      {/* Password for confirmation */}
      <ScrollSection label="Confirm Password" value={formData.password} onChangeText={(v: string) => handleChange('password', v)} secureTextEntry />

      {/* Save Button */}
      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveButtonText}>Save Changes</Text>
      </TouchableOpacity>
    </View>
  );
}

type ScrollSectionProps = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
} & React.ComponentProps<typeof TextInput>;

const ScrollSection = ({ label, value, onChangeText, ...rest }: ScrollSectionProps) => (
  <View style={styles.inputGroup}>
    <Text style={styles.label}>{label}</Text>
    <TextInput
      value={value}
      onChangeText={onChangeText}
      style={styles.input}
      {...rest}
    />
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#141414',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    padding: 8,
    zIndex: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 20,
    textAlign: 'center',
    color: 'white'
  },
  inputGroup: {
    marginBottom: 15,
  },
  label: {
    fontSize: 16,
    color: '#888',
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    backgroundColor: '#FFF',
  },
  saveButton: {
    backgroundColor: '#bb3a40',
    borderRadius: 8,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 30,
  },
  saveButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});