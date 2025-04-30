import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import * as Location from 'expo-location';
import { Menu, Button, Provider } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { TouchableOpacity } from 'react-native';

export default function MapScreen() {
  const [location, setLocation] = useState<Location.LocationObjectCoords | null>(null);
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(true); // Track loading state

  const IOT_DEVICES = [
    { id: 1, latitude: 36.8975, longitude: 30.7133, title: "Building A" },
    { id: 2, latitude: 36.8980, longitude: 30.7180, title: "Building B" },
    { id: 3, latitude: 36.8985, longitude: 30.7200, title: "Building C" },
    { id: 4, latitude: 36.8990, longitude: 30.7240, title: "Building D" }
  ];

  useEffect(() => {
    (async () => {
      try {
        let { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          Alert.alert('Permission Denied', 'Enable location permissions from settings.');
          setLoading(false);
          return;
        }

        let userLocation = await Location.getCurrentPositionAsync({});
        setLocation(userLocation.coords);
      } catch (error) {
        Alert.alert('Error', 'Failed to get location.');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <Provider>
      <View style={styles.container}>
        <MapView
          style={styles.map}
          initialRegion={{
            latitude: location?.latitude || 37.7749,
            longitude: location?.longitude || -122.4194,
            latitudeDelta: 0.05,
            longitudeDelta: 0.05,
          }}
          showsUserLocation={true}
          showsMyLocationButton={true}
        >
          {/* Show User Location */}
          {location && (
            <Marker
              coordinate={{ latitude: location.latitude, longitude: location.longitude }}
              title="You are here"
              pinColor="blue"
            />
          )}

          {/* Show IoT Devices */}
          {IOT_DEVICES.map(device => (
            <Marker
              key={device.id}
              coordinate={{ latitude: device.latitude, longitude: device.longitude }}
              title={device.title}
              pinColor="red"
            />
          ))}
        </MapView>
        </View>

        {/* Dropdown Menu */}
        <View style={styles.menuContainer}>
        <Menu
          visible={visible}
          onDismiss={() => setVisible(false)}
          anchor={<Button onPress={() => setVisible(true)}>Options</Button>}
          anchorPosition="top"
          contentStyle={styles.menuContent}>
          <Menu.Item onPress={() => Alert.alert('Emergency Contact', 'Calling emergency services...')} title="Emergency Contact" />
          <Menu.Item onPress={() => Alert.alert('Report an Issue', 'Issue reported successfully.')} title="Report an Issue" />
        </Menu>
      </View>
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
  loaderContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },

  menuContainer: {
    position: "absolute",
    top: 10,  // ✅ Position it near the top
    left: 10,  // ✅ Align it to the left side
    zIndex: 1000,  // ✅ Ensure it is rendered above other UI elements
    borderWidth: 2, // ✅ Border thickness  
    borderColor: "#007AFF", // ✅ Border color (blue)  
    borderRadius: 100, // ✅ Rounded edges  
    paddingVertical: 5, // ✅ Padding for height  
    paddingHorizontal:2.5, // ✅ Padding for width  
    alignSelf: "flex-start", // ✅ Ensures it doesn't stretch  
    backgroundColor: "white", // ✅ Background color
  },
  menuContent: {
    width: 220, // ✅ Adjust menu width
    padding: 5,
  },
});
