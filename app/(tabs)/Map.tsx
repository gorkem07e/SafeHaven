import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ActivityIndicator, Alert, TouchableOpacity, Image, Text, Linking  } from 'react-native';
import MapView, { Marker, Circle, Callout  } from 'react-native-maps';
import * as Location from 'expo-location';
import { Menu, Button, Provider } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useLanguage } from '@/i18n/LanguageContext';

export default function MapScreen() {
  const { t } = useLanguage();
  const [location, setLocation] = useState<Location.LocationObjectCoords | null>(null);
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(true); // Track loading state

  const IOT_DEVICES = [
    { id: 1, latitude: 36.8975, longitude: 30.7133, name: "A" },
    { id: 2, latitude: 36.8980, longitude: 30.7180, name: "B" },
    { id: 3, latitude: 36.8985, longitude: 30.7200, name: "C" },
    { id: 4, latitude: 36.8990, longitude: 30.7240, name: "D" }
  ];

  const BEACONS = [
  // Existing
  { id: 'b1', latitude: 36.8977, longitude: 30.7140, owner: 'John Doe', phone: '123-456-7890' },
  { id: 'b2', latitude: 36.8991, longitude: 30.7225, owner: 'Jane Smith', phone: '987-654-3210' },
  { id: 'b3', latitude: 36.8992, longitude: 30.7225, owner: 'George Smith', phone: '' },
  { id: 'b4', latitude: 36.8993, longitude: 30.7225, owner: 'Yusuf Smith', phone: '' },
  { id: 'b5', latitude: 36.8991, longitude: 30.7226, owner: 'Ali Smith', phone: '' },

  // 🔴 Cluster for Building D (16 beacons)
  { id: 'd1', latitude: 36.8990, longitude: 30.7240, owner: 'Decoy D1', phone: '' },
  { id: 'd2', latitude: 36.8991, longitude: 30.7241, owner: 'Decoy D2', phone: '' },
  { id: 'd3', latitude: 36.8992, longitude: 30.7242, owner: 'Decoy D3', phone: '' },
  { id: 'd4', latitude: 36.8990, longitude: 30.7242, owner: 'Decoy D4', phone: '' },
  { id: 'd5', latitude: 36.8991, longitude: 30.7243, owner: 'Decoy D5', phone: '' },
  { id: 'd6', latitude: 36.8990, longitude: 30.7244, owner: 'Decoy D6', phone: '' },
  { id: 'd7', latitude: 36.8993, longitude: 30.7241, owner: 'Decoy D7', phone: '' },
  { id: 'd8', latitude: 36.8993, longitude: 30.7240, owner: 'Decoy D8', phone: '' },
  { id: 'd9', latitude: 36.8992, longitude: 30.7240, owner: 'Decoy D9', phone: '' },
  { id: 'd10', latitude: 36.8994, longitude: 30.7241, owner: 'Decoy D10', phone: '' },
  { id: 'd11', latitude: 36.8991, longitude: 30.7239, owner: 'Decoy D11', phone: '' },
  { id: 'd12', latitude: 36.8990, longitude: 30.7238, owner: 'Decoy D12', phone: '' },
  { id: 'd13', latitude: 36.8992, longitude: 30.7238, owner: 'Decoy D13', phone: '' },
  { id: 'd14', latitude: 36.8993, longitude: 30.7239, owner: 'Decoy D14', phone: '' },
  { id: 'd15', latitude: 36.8994, longitude: 30.7239, owner: 'Decoy D15', phone: '' },
  { id: 'd16', latitude: 36.8991, longitude: 30.7242, owner: 'Decoy D16', phone: '' },

  // 🟠 Cluster for Building C (11 beacons)
  { id: 'c1', latitude: 36.8985, longitude: 30.7200, owner: 'Decoy C1', phone: '' },
  { id: 'c2', latitude: 36.8986, longitude: 30.7201, owner: 'Decoy C2', phone: '' },
  { id: 'c3', latitude: 36.8984, longitude: 30.7200, owner: 'Decoy C3', phone: '' },
  { id: 'c4', latitude: 36.8985, longitude: 30.7201, owner: 'Decoy C4', phone: '' },
  { id: 'c5', latitude: 36.8986, longitude: 30.7199, owner: 'Decoy C5', phone: '' },
  { id: 'c6', latitude: 36.8985, longitude: 30.7198, owner: 'Decoy C6', phone: '' },
  { id: 'c7', latitude: 36.8984, longitude: 30.7199, owner: 'Decoy C7', phone: '' },
  { id: 'c8', latitude: 36.8987, longitude: 30.7200, owner: 'Decoy C8', phone: '' },
  { id: 'c9', latitude: 36.8986, longitude: 30.7202, owner: 'Decoy C9', phone: '' },
  { id: 'c10', latitude: 36.8983, longitude: 30.7199, owner: 'Decoy C10', phone: '' },
  { id: 'c11', latitude: 36.8985, longitude: 30.7202, owner: 'Decoy C11', phone: '' },

  // 🟢 Scattered Far (to test low/no density)
  { id: 'x1', latitude: 36.8960, longitude: 30.7100, owner: 'Far A', phone: '' },
  { id: 'x2', latitude: 36.9000, longitude: 30.7300, owner: 'Far B', phone: '' },
  { id: 'x3', latitude: 36.8940, longitude: 30.7090, owner: 'Far C', phone: '' }
];

    // 🔍 Utility to calculate distance between two coordinates in meters
  function getDistanceFromLatLonInMeters(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 6371e3; // meters
    const φ1 = lat1 * Math.PI / 180;
    const φ2 = lat2 * Math.PI / 180;
    const Δφ = (lat2 - lat1) * Math.PI / 180;
    const Δλ = (lon2 - lon1) * Math.PI / 180;

    const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
              Math.cos(φ1) * Math.cos(φ2) *
              Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
  }

  // 🔥 Color based on number of nearby beacons
  function getBeaconDensityColor(count: number) {
    if (count >= 15) return 'rgba(255, 0, 0, 0.4)';       // Red - High
    if (count >= 10) return 'rgba(255, 165, 0, 0.3)';     // Orange - Medium
    if (count >= 1) return 'rgba(255, 255, 0, 0.2)';     // Yellow - Low
    return 'rgba(0, 255, 0, 0.1)';                       // Green - None
  }


  useEffect(() => {
    (async () => {
      try {
        let { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          Alert.alert(t('map.permissionTitle'), t('map.permissionMessage'));
          setLoading(false);
          return;
        }

        let userLocation = await Location.getCurrentPositionAsync({});
        setLocation(userLocation.coords);
      } catch (error) {
        Alert.alert(t('common.error'), t('map.locationFailed'));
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
              title={t('map.youAreHere')}
              pinColor="blue"
            />
          )}

          {/* IoT Devices and Heat Circles */}
          {IOT_DEVICES.map(device => {
            const nearbyBeacons = BEACONS.filter(beacon => {
              const dist = getDistanceFromLatLonInMeters(
                device.latitude, device.longitude,
                beacon.latitude, beacon.longitude
              );
              return dist <= 200;
            });

            const fillColor = getBeaconDensityColor(nearbyBeacons.length);

            return (
              <React.Fragment key={`device-${device.id}`}>
                <Marker
                  coordinate={{ latitude: device.latitude, longitude: device.longitude }}
                  title={t('map.building', { name: device.name })}
                  image={require('@/assets/images/house_user_icon.png')}
                />
                <Circle
                  center={{ latitude: device.latitude, longitude: device.longitude }}
                  radius={200}
                  strokeColor="transparent"
                  fillColor={fillColor}
                />
              </React.Fragment>
            );
          })}

          {/* Beacon markers */}
          {BEACONS.map(beacon => (
            <Marker
              key={beacon.id}
              coordinate={{ latitude: beacon.latitude, longitude: beacon.longitude }}
              title={t('map.beacon', { owner: beacon.owner })}
              image={require('@/assets/images/location-icon.png')}
              icon={require('@/assets/images/location-icon.png')}
              
            >
              <Callout>
                <View>
                  <Text>{t('map.owner')}: {beacon.owner}</Text>
                  <Text>{t('map.phone')}: {beacon.phone || '-'}</Text>
                </View>
              </Callout>
            </Marker>
          ))}
        </MapView>
        </View>

        {/* Dropdown Menu */}
        <View style={styles.menuContainer}>
        <Menu
          visible={visible}
          onDismiss={() => setVisible(false)}
          anchor={
          <TouchableOpacity onPress={() => setVisible(true)} style={{borderWidth: 0.1, borderRadius: 100,backgroundColor: 'white', padding: 8 }}>
            <Image
              source={require('@/assets/images/ring_icon.png')}
              style={{
                width: 30,
                height: 30,
                tintColor: 'gray',
              }}
              resizeMode="contain"
            />
          </TouchableOpacity>}
          anchorPosition="top"
          contentStyle={styles.menuContent}>
          <Menu.Item
            onPress={() => {
              Alert.alert(
                t('map.emergencyCall'),
                t('map.emergencyConfirm'),
                [
                  { text: t('common.cancel'), style: 'cancel' },
                  {
                    text: t('map.call'),
                    onPress: () => Linking.openURL('tel:112'),
                    style: 'destructive',
                  },
                ]
              );
            }}
            title={t('map.emergencyCall')}
          />
          <Menu.Item onPress={() => Alert.alert(t('map.reportIssue'), t('map.issueReported'))} title={t('map.reportIssue')} />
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
    top: 10,
    left: 10,
    zIndex: 1000,
    borderWidth: 0.1,          // ❌ No border
    borderRadius: 100,       // ✅ Keep the rounded tap area
    paddingVertical: 5,
    paddingHorizontal: 5,
    alignSelf: "flex-start",
    backgroundColor: "transparent", // 🔥 Fully transparent background
  },
  menuContent: {
    width: 220, // ✅ Adjust menu width
    padding: 5,
  },
});
