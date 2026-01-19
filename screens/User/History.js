import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import BottomNavBar from '../../components/BottomNavbar';
import TopBar from '../../components/Header';  
export default function HistoryScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <TopBar
        title="Edit Profile"
        badgeCount={3}
        onNotificationPress={() => navigation.navigate('Notifications')}/>
        <Text style={styles.text}>History Screen</Text>     
        <BottomNavBar />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    },
    text: {
    fontSize: 20,
    fontWeight: '600',
    },
});