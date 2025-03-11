import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Menu, Divider, Provider } from 'react-native-paper';


const Profile = () => {
  return (
    <Provider>
    <ScrollView style={styles.container}>

      {/* Profile Picture */}
      <View style={styles.profilePictureContainer}>
        <Image
          source={ { uri: 'https://st.depositphotos.com/2101611/3925/v/450/depositphotos_39258143-stock-illustration-businessman-avatar-profile-picture.jpg' } } // Replace with your image URL
          style={styles.profilePicture}
        />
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
      </View>

      {/* Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Parents</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Children</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  </Provider>
);
};

const styles = StyleSheet.create({
container: {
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
  justifyContent: 'space-around',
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
});

export default Profile