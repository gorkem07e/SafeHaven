import React, { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Button, Provider } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import * as ImagePicker from 'expo-image-picker';
import * as FileSystem from 'expo-file-system';

import { auth, db, storage } from '@/firebaseConfig';

const Profile = () => {
  const router = useRouter();
  const [userInfo, setUserInfo] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const userRef = doc(db, 'Users', user.uid);
        const userSnap = await getDoc(userRef);
        if (userSnap.exists()) {
          setUserInfo(userSnap.data());
        }
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.replace('/login');
    } catch (error) {
      Alert.alert('Hata', 'Çıkış yapılamadı.');
    }
  };

  const handleImagePick = async () => {
    try {
      const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permissionResult.granted) {
        Alert.alert('İzin Gerekli', 'Galeriye erişim izni vermelisiniz.');
        return;
      }
  
      const result = await ImagePicker.launchImageLibraryAsync({
        allowsEditing: true,
        quality: 0.7,
        aspect: [1, 1], // kare görüntü
        base64: false,
      });
  
      if (result.canceled) return;
  
      const image = result.assets[0];
      const response = await fetch(image.uri);
      const blob = await response.blob();
  
      const user = auth.currentUser;
      if (!user) return;
  
      const imageRef = ref(storage, `profilePictures/${user.uid}.jpg`);
      await uploadBytes(imageRef, blob);
  
      const downloadURL = await getDownloadURL(imageRef);
      await updateDoc(doc(db, 'Users', user.uid), { photoURL: downloadURL });
  
      setUserInfo((prev: any) => ({ ...prev, photoURL: downloadURL }));
      Alert.alert('Başarılı', 'Profil fotoğrafı güncellendi.');
    } catch (error: any) {
      console.error('Fotoğraf yükleme hatası:', error);
      Alert.alert('Hata', error.message || 'Fotoğraf yüklenemedi.');
    }
  };
  

  if (loading) return <Text>Loading...</Text>;
  if (!userInfo) return <Text>No user data found.</Text>;

  return (
    <Provider>
      <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 150 }}>
        {/* Profile Picture */}
        <View style={styles.profilePictureContainer}>
          <TouchableOpacity onPress={handleImagePick}>
            <Image
              source={
                userInfo.photoURL
                  ? { uri: userInfo.photoURL }
                  : require('@/assets/images/avatar-profile-picture.jpg')
              }
              style={styles.profilePicture}
            />
          </TouchableOpacity>
        </View>

        {/* Edit Profile Button */}
        <View style={{ alignItems: 'center', marginBottom: 1, marginTop: 20 }}>
          <Button
            mode="outlined"
            onPress={() => router.push('/profileSettings')}
            style={{ borderColor: '#bb3a40', backgroundColor: '#bb3a40' }}
            labelStyle={{ color: 'white', fontWeight: 'bold' }}
          >
            Edit Profile
          </Button>
        </View>

        {/* Personal Information */}
        <View style={styles.infoContainer}>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Personal Information</Text>
            <Text style={styles.infoText}>Name: {userInfo.fullName || '-'}</Text>
            <Text style={styles.infoText}>Emergency Contact: {userInfo.emergencyContact || '-'}</Text>
          </View>
          <View style={styles.card}>
          <Text style={styles.cardTitle}>Health Information</Text>
          <Text style={styles.infoText}>Health Issues: {userInfo.healthIssues || '-'}</Text>
          </View>
          <View style={styles.card}>
          <Text style={styles.cardTitle}>Device Info</Text>
          <Text style={styles.infoText}>Beacon ID: {userInfo.beaconID || '-'}</Text>
          <Text style={styles.infoText}>Wristband ID: {userInfo.wristbandID || '-'}</Text>
          </View>
        </View>

        {/* Logout Button */}
        <View style={styles.logoutContainer}>
          <Button
            mode="contained"
            onPress={handleLogout}
            style={styles.logoutButton}
            labelStyle={{ color: 'white', fontWeight: 'bold' }}
            buttonColor='red'
          >
            Log Out
          </Button>
        </View>
      </ScrollView>
    </Provider>
  );
};

const styles = StyleSheet.create({
  content: {
    padding: 20,
    paddingBottom: 80,
  },

  container: {
    padding: 20,
    flex: 1,
    backgroundColor: '#CCCCCC',
  },
  menuContainer: {
    alignItems: 'flex-end',
    padding: 10,
  },
  menuButton: {
    fontSize: 24,
  },
  profilePictureContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  profilePicture: {
    width: 150,
    height: 150,
    borderRadius: 75,
  },
  infoContainer: {
    marginTop: 20,
    paddingHorizontal: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 10,
    color: '#F4F5FC'
  },
  info: {
    fontSize: 16,
    marginTop: 5,
    color: '#F4F5FC'
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 30,
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 10,
    width: '40%',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
  logoutContainer: {
    marginTop: 20,
    width: '100%',
    color: 'red',
  },
  logoutButton: {
    borderColor: 'red',
  },
  familyButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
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
    color: '#f4F5FC'
  },
  infoText: {
    fontSize: 16,
    marginBottom: 4,
    color: '#f4F5FC'
  },
});

export default Profile;
