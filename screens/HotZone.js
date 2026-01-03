import React, { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import MapView from 'react-native-maps';
import * as Location from 'expo-location';
import BottomNavBar from '../components/BottomNavbar';

export default function HotZoneScreen() {
  const [location, setLocation] = useState(null);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') return;

      const currentLocation = await Location.getCurrentPositionAsync({});
      setLocation(currentLocation.coords);
    })();
  }, []);

  if (!location) return null;

  return (
    <View style={styles.container}>
    <MapView
      style={styles.map}
      showsUserLocation={true}   // 👤 blue person dot
      followsUserLocation={true}
      region={{
        latitude: location.latitude,
        longitude: location.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      }}
    />
    <BottomNavBar />
    </View>
  );
}

const styles = StyleSheet.create({
    container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
});
