import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

export default function TopBar({ title,onNotificationPress,badgeCount, navigation }) {
  return (
    <View style={styles.container}>

      {/* Left: Logo + Page Name */}
      <View style={styles.leftSection}>
        <Image
          source={require('../assets/project_logo.png')}
          style={styles.logo}
        />
        <Text style={styles.title}>{title}</Text>
      </View>

      {/* Right: Notification */}
      <TouchableOpacity
        style={styles.notification}
        onPress={navigation ? () => navigation.navigate('Notification') : onNotificationPress}
        activeOpacity={0.7}
      >
        <MaterialIcons name="notifications-none" size={28} color="#000" />

        {badgeCount > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{badgeCount}</Text>
          </View>
        )}
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 76,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderColor: '#eee',
    backgroundColor: '#38b6ff'
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  logo: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
    marginRight: 8,
    marginTop:10
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#222',
    marginTop:10
  },
  notification: {
    position: 'relative',
    marginTop:10
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#FF3B30',
    borderRadius: 10,
    width: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center'
  },
  badgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: 'bold'
  }
});
