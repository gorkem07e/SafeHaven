import { View, Text, StyleSheet, ScrollView } from 'react-native'
import React from 'react'
import { Provider } from 'react-native-paper'

const MyDevices = () => {
  return (
      <Provider>
        <ScrollView style={styles.container}>

          <View style={styles.infoContainer}>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Person 1</Text>
              <Text style={styles.infoText}>Name: Jesse</Text>
              <Text style={styles.infoText}>Surname: Pinkman</Text>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>Person 2</Text>
              <Text style={styles.infoText}>Name: Skylar</Text>
              <Text style={styles.infoText}>Surname: White</Text>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>Person 3</Text>
              <Text style={styles.infoText}>Name: Walter Jr.</Text>
              <Text style={styles.infoText}>Surname: White</Text>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>Person 4</Text>
              <Text style={styles.infoText}>Name: Saul</Text>
              <Text style={styles.infoText}>Surname: Goodman</Text>
            </View>

          </View>

      </ScrollView>
    </Provider>
  )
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
    backgroundColor: '#24293E',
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

export default MyDevices