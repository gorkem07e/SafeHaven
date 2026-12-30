import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Provider, FAB } from 'react-native-paper';
import { router } from 'expo-router';
import { collection, getDocs, deleteDoc, doc, query, where } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { db } from '@/firebaseConfig';

type Wristband = { id: string; name?: string; userID?: string };

const MyDevices = () => {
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
      Alert.alert('Hata', 'Wristband silinirken bir sorun oluştu.');
    }
  };

  return (
    <Provider>
      <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 200 }}>
        <View style={styles.infoContainer}>
          {wristbands.map((wb, index) => (
            <View key={wb.id} style={styles.card}>
              <Text style={styles.cardTitle}>Wristband {index + 1}</Text>
              <Text style={styles.infoText}>İsim: {wb.name}</Text>
              <Text style={styles.infoText}>Wristband ID: {wb.userID}</Text>

              <TouchableOpacity
                style={styles.removeButton}
                onPress={() => {
                  Alert.alert(
                    'Wristband Sil',
                    `${wb.name} isimli wristband silinsin mi?`,
                    [
                      { text: 'İptal', style: 'cancel' },
                      { text: 'Sil', style: 'destructive', onPress: () => removeWristband(wb.id) },
                    ]
                  );
                }}
              >
                <Text style={styles.removeButtonText}>Sil</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>

      <FAB
        style={styles.fab}
        color="white"
        label="Wristband Ekle"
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
