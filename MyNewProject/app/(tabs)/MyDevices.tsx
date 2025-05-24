import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Provider, FAB } from 'react-native-paper';
import { router } from 'expo-router';

const MyDevices = () => {
  const [people, setPeople] = useState([
    { id: '1', name: 'Jesse', surname: 'Pinkman' },
    { id: '2', name: 'Skylar', surname: 'White' },
    { id: '3', name: 'Walter Jr.', surname: 'White' },
    { id: '4', name: 'Saul', surname: 'Goodman' },
  ]);

  const removePerson = (id: string) => {
    setPeople(prev => prev.filter(person => person.id !== id));
  };

  return (
    <Provider>
      <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 200 }}>
        <View style={styles.infoContainer}>
          {people.map((person, index) => (
            <View key={person.id} style={styles.card}>
              <Text style={styles.cardTitle}>Person {index + 1}</Text>
              <Text style={styles.infoText}>Name: {person.name}</Text>
              <Text style={styles.infoText}>Surname: {person.surname}</Text>

              {/* Remove Button */}
              <TouchableOpacity
                style={styles.removeButton}
                onPress={() => {
                  Alert.alert(
                    'Remove Person',
                    `Are you sure you want to remove ${person.name} ${person.surname}?`,
                    [
                      { text: 'Cancel', style: 'cancel' },
                      { text: 'Remove', style: 'destructive', onPress: () => removePerson(person.id) },
                    ]
                  );
                }}
              >
                <Text style={styles.removeButtonText}>Remove</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>

      <FAB
        style={styles.fab}
        color="white"
        label="Add Device"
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