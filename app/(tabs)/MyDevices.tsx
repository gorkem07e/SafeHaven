import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Provider, FAB } from 'react-native-paper';
import { router } from 'expo-router';
import { collection, getDocs, deleteDoc, doc, query, where } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { db } from '@/firebaseConfig';
import { useLanguage } from '@/i18n/LanguageContext';

type Wristband = { id: string; name?: string; userID?: string };

const MyDevices = () => {
  const { t } = useLanguage();
  const [wristbands, setWristbands] = useState<Wristband[]>([]);

  useEffect(() => {
    fetchWristbands();
  }, []);

  const fetchWristbands = async () => {
    const auth = getAuth();
    const currentUser = auth.currentUser;
    if (!currentUser) {
      setWristbands([]);
      return;
    }

    const q = query(
      collection(db, 'Wristbands'),
      where('ownerID', '==', currentUser.uid)
    );

    const snapshot = await getDocs(q);
    const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    setWristbands(data);
  };

  const removeWristband = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'Wristbands', id));
      fetchWristbands();
    } catch (err) {
      Alert.alert(t('common.error'), t('devices.deleteFailed'));
    }
  };

  return (
    <Provider>
      <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 200 }}>
        <View style={styles.infoContainer}>
          {wristbands.map((wb, index) => (
            <View key={wb.id} style={styles.card}>
              <Text style={styles.cardTitle}>{t('devices.cardTitle', { number: index + 1 })}</Text>
              <Text style={styles.infoText}>{t('field.name')}: {wb.name}</Text>
              <Text style={styles.infoText}>{t('field.wristbandId')}: {wb.userID}</Text>

              <TouchableOpacity
                style={styles.removeButton}
                onPress={() => {
                  Alert.alert(
                    t('devices.deleteTitle'),
                    t('devices.deleteConfirm', { name: wb.name ?? '-' }),
                    [
                      { text: t('common.cancel'), style: 'cancel' },
                      { text: t('common.delete'), style: 'destructive', onPress: () => removeWristband(wb.id) },
                    ]
                  );
                }}
              >
                <Text style={styles.removeButtonText}>{t('common.delete')}</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>

      <FAB
        style={styles.fab}
        color="white"
        label={t('devices.add')}
        onPress={() => router.push('/add-device')}
      />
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
  infoText: {
    fontSize: 16,
    marginBottom: 4,
    color: '#f4F5FC',
  },
  removeButton: {
    marginTop: 10,
    backgroundColor: '#bb3a40',
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
  },
  removeButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  fab: {
    position: 'absolute',
    bottom: 95,
    alignSelf: 'center',
    backgroundColor: '#bb3a40',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
});

export default MyDevices;
