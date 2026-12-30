import React, { useEffect, useState } from 'react';
import { View, TextInput, ScrollView, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { Button, Provider, Text } from 'react-native-paper';
import { auth, db } from '@/firebaseConfig';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '@/i18n/LanguageContext';

const ProfileSettings = () => {
  const router = useRouter();
  const { t } = useLanguage();
  const [form, setForm] = useState({
    fullName: '',
    healthIssues: '',
    emergencyContact: '',
    beaconID: '',
    wristbandID: '',
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {
      const user = auth.currentUser;
      if (user) {
        const ref = doc(db, 'Users', user.uid);
        const snap = await getDoc(ref);
        if (snap.exists()) {
          setForm({ ...form, ...snap.data() });
        }
      }
      setLoading(false);
    };

    fetchUserData();
  }, []);

  const handleSave = async () => {
    const user = auth.currentUser;
    if (!user) return;

    try {
      await setDoc(doc(db, 'Users', user.uid), form, { merge: true });
      Alert.alert(t('common.success'), t('profile.saved'));
      router.back();
    } catch (error) {
      Alert.alert(t('common.error'), t('profile.saveFailed'));
    }
  };

  if (loading) return <Text style={styles.loadingText}>{t('common.loading')}</Text>;

  return (
    <Provider>
      <ScrollView style={styles.container} contentContainerStyle={{ paddingTop: 150 ,}}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#bb3a40" />
          </TouchableOpacity>
        <View style={styles.infoContainer}>

          

          {/* Personal Info */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{t('profile.personalInfo')}</Text>
            <TextInput
              style={styles.input}
              placeholder={t('field.name')}
              value={form.fullName}
              onChangeText={(text) => setForm({ ...form, fullName: text })}
              placeholderTextColor="#999"
            />
            <TextInput
              style={styles.input}
              placeholder={t('field.emergencyContact')}
              value={form.emergencyContact}
              onChangeText={(text) => setForm({ ...form, emergencyContact: text })}
              placeholderTextColor="#999"
            />
          </View>

          {/* Health Info */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{t('field.healthIssues')}</Text>
            <TextInput
              style={styles.input}
              placeholder={t('field.healthIssues')}
              value={form.healthIssues}
              onChangeText={(text) => setForm({ ...form, healthIssues: text })}
              placeholderTextColor="#999"
            />
          </View>

          {/* Device Info */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{t('profile.deviceInfo')}</Text>
            <TextInput
              style={styles.input}
              placeholder={t('field.beaconId')}
              value={form.beaconID}
              onChangeText={(text) => setForm({ ...form, beaconID: text })}
              placeholderTextColor="#999"
            />
            <TextInput
              style={styles.input}
              placeholder={t('field.wristbandId')}
              value={form.wristbandID}
              onChangeText={(text) => setForm({ ...form, wristbandID: text })}
              placeholderTextColor="#999"
            />
          </View>
        </View>

        {/* Save Button */}
        <View style={styles.logoutContainer}>
          <Button
            mode="contained"
            onPress={handleSave}
            style={styles.logoutButton}
            labelStyle={{ color: 'white', fontWeight: 'bold' }}
            buttonColor="#bb3a40"
          >
            {t('profile.save')}
          </Button>
        </View>
      </ScrollView>
    </Provider>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flex: 1,
    backgroundColor: '#CCCCCC',
  },
  infoContainer: {
    marginTop: 20,
    paddingHorizontal: 20,
  },
  card: {
    backgroundColor: '#141414',
    borderRadius: 12,
    padding: 16,
    marginVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#f4F5FC',
  },
  input: {
    backgroundColor: '#F4F5FC',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 16,
    color: '#000',
    marginBottom: 10,
  },
  logoutContainer: {
    marginTop: 20,
    width: '100%',
  },
  logoutButton: {
    borderColor: '#bb3a40',
  },
  loadingText: {
    marginTop: 40,
    textAlign: 'center',
    fontSize: 16,
    color: '#333',
  },
  backButton: {
    position: "absolute",
    top: 50,
    left: 20,
    padding: 8,
    zIndex: 10,
  },
});

export default ProfileSettings;
