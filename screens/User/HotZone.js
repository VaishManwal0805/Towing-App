import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, Linking } from 'react-native';
import MapView, { Marker, Circle } from 'react-native-maps';
import * as Location from 'expo-location';
import BottomNavBar from '../../components/BottomNavbar';
import TopBar from '../../components/Header';
export default function HotZoneScreen() {
  const [location, setLocation] = useState(null);

  // 🔴 Example hot zone (can be API-based later)
  const hotZone = {
    title: "Accident Prone Area",
    latitude: 18.5204,
    longitude: 73.8567,
    radius: 500, // meters
    risk: "High",
  };

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') return;

      const currentLocation = await Location.getCurrentPositionAsync({});
      setLocation(currentLocation.coords);
    })();
  }, []);

  if (!location) return null;

  const openInMaps = () => {
    const url = `https://www.google.com/maps/search/?api=1&query=${hotZone.latitude},${hotZone.longitude}`;
    Linking.openURL(url);
  };

  return (
    <View style={styles.container}>
      <TopBar
        title="Edit Profile"
        badgeCount={3}
        onNotificationPress={() => navigation.navigate('Notifications')}/>
      <MapView
        style={styles.map}
        showsUserLocation={true}
        region={{
          latitude: location.latitude,
          longitude: location.longitude,
          latitudeDelta: 0.02,
          longitudeDelta: 0.02,
        }}
      >
        {/* 🔴 Hot Zone Marker */}
        <Marker
          coordinate={{
            latitude: hotZone.latitude,
            longitude: hotZone.longitude,
          }}
          title={hotZone.title}
          pinColor="red"
        />

        {/* 🔴 Hot Zone Radius */}
        <Circle
          center={{
            latitude: hotZone.latitude,
            longitude: hotZone.longitude,
          }}
          radius={hotZone.radius}
          strokeColor="rgba(255,0,0,0.6)"
          fillColor="rgba(255,0,0,0.2)"
        />
      </MapView>

      {/* 📦 Hot Zone Info Box */}
      <View style={styles.hotZoneCard}>
        <Text style={styles.title}>{hotZone.title}</Text>
        <Text style={styles.text}>Risk Level: {hotZone.risk}</Text>
        <Text style={styles.text}>Radius: {hotZone.radius} meters</Text>

        <TouchableOpacity style={styles.button} onPress={openInMaps}>
          <Text style={styles.buttonText}>See Location</Text>
        </TouchableOpacity>
      </View>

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
  hotZoneCard: {
    position: 'absolute',
    bottom: 70,
    left: 15,
    right: 15,
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    elevation: 5,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  text: {
    fontSize: 14,
    marginBottom: 3,
  },
  button: {
    marginTop: 10,
    backgroundColor: '#e53935',
    paddingVertical: 8,
    borderRadius: 5,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});
