import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Menu, Divider, Provider } from 'react-native-paper';
import { Button } from 'react-native-paper';
import { useRouter } from 'expo-router';

const Profile = () => {
  const router = useRouter();

  const handleLogout = () => {
    // You can also clear AsyncStorage or authentication tokens here
    router.replace('/login'); // Navigate to login screen
  };
  return (
    <Provider>
    <ScrollView style={styles.container}>

      {/* Profile Picture */}
      <View style={styles.profilePictureContainer}>
        <Image source={require('@/assets/images/avatar-profile-picture.jpg')} style={styles.profilePicture} />
      </View>

      {/* Personal Information */}
      <View style={styles.infoContainer}>
        <Text style={styles.label}>Name:</Text>
        <Text style={styles.info}>John Doe</Text>

        <Text style={styles.label}>Surname:</Text>
        <Text style={styles.info}>Dodge</Text>

        <Text style={styles.label}>Age:</Text>
        <Text style={styles.info}>30</Text>

        <Text style={styles.label}>Sex:</Text>
        <Text style={styles.info}>Male</Text>

        <Text style={styles.label}>Blood Type:</Text>
        <Text style={styles.info}>O Rh+</Text>

        <Text style={styles.label}>Diseases:</Text>
        <Text style={styles.info}>None</Text>

        <Text style={styles.label}>Beacon ID:</Text>
        <Text style={styles.info}>123456789</Text>

        <Text style={styles.label}>IOT ID:</Text>
        <Text style={styles.info}>111222333</Text>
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
  paddingBottom: 80, // so button doesn’t overlap content
},

container: {
  padding: 20,
  flex: 1,
  backgroundColor: '#fff',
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
},
info: {
  fontSize: 16,
  marginTop: 5,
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
});

export default Profile