import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { Menu, Divider, Provider } from 'react-native-paper';
import { Button } from 'react-native-paper';
import { useRouter } from 'expo-router';

const Profile = () => {
  const router = useRouter();

  const handleLogout = () => {
  Alert.alert(
    'Log Out',
    'Are you sure you want to log out?',
    [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Log Out',
        style: 'destructive',
        onPress: () => {
          // Clear tokens, AsyncStorage, etc. here if needed
          router.replace('/login');
        },
      },
    ]
  );
};
  return (
    <Provider>
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 150 }}>

      {/* Profile Picture */}
      <View style={styles.profilePictureContainer}>
        <Image source={require('@/assets/images/avatar-profile-picture.jpg')} style={styles.profilePicture} />
      </View>

      {/* Edit Profile Button */}
      <View style={{ alignItems: 'center', marginBottom: 1, marginTop:20 }}>
        <Button
          mode="outlined"
          onPress={() => router.push('/profileSettings')}
          style={{borderColor:'#bb3a40', backgroundColor:'#bb3a40' }}
          labelStyle={{ color: 'white', fontWeight: 'bold' }}
        >
          Edit Profile
        </Button>
      </View>

      {/* Personal Information */}
      <View style={styles.infoContainer}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Personal Info</Text>
          <Text style={styles.infoText}>Name: John</Text>
          <Text style={styles.infoText}>Surname: Doe</Text>
          <Text style={styles.infoText}>Age: 30</Text>
          <Text style={styles.infoText}>Sex: Male</Text>
          </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Health Info</Text>
          <Text style={styles.infoText}>Blood Type: O Rh+</Text>
          <Text style={styles.infoText}>Diseases: None</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Device Info</Text>
          <Text style={styles.infoText}>Beacon ID: 123456789</Text>
          <Text style={styles.infoText}>IOT ID: 111222333</Text>
        </View>
      </View>

      {/* Buttons 
      <View style={styles.familyButtons}>
          <Button mode="contained" style={styles.button}>Parents</Button>
          <Button mode="contained" style={styles.button}>Children</Button>
        </View>
        */}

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
  color:'#f4F5FC'
},
infoText: {
  fontSize: 16,
  marginBottom: 4,
  color:'#f4F5FC'
},


});


export default Profile