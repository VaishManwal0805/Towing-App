import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
  Platform
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import BottomNavBar from '../../components/BottomNavbar';
import TopBar from '../../components/Header';

export default function EditProfileScreen({ navigation }) {
  const [profileImage, setProfileImage] = useState(null);

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    vehicleNumber: '',
    vehicleType: '',
    emergencyContact: '',
  });

  const handleChange = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  const pickImage = async () => {
    // Ask permission (mobile only)
    if (Platform.OS !== 'web') {
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (permission.status !== 'granted') {
        Alert.alert(
          'Permission Required',
          'Please allow access to your photos.'
        );
        return;
      }
    }

    // Open system image picker
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!result.canceled) {
      setProfileImage(result.assets[0].uri);
    }
  };

  const handleSave = () => {
    Alert.alert(
      'Profile Updated',
      'Your profile has been updated successfully.'
    );

    console.log('Profile Data:', form);
    console.log('Profile Image URI:', profileImage);
  };

  return (
    <View style={styles.mainContainer}>
    <TopBar
  title="Edit Profile"
  badgeCount={3}
  onNotificationPress={() => navigation.navigate('Notifications')}
/>
    <ScrollView contentContainerStyle={styles.container}>

      {/* Profile Image */}
      <TouchableOpacity onPress={pickImage} style={styles.imageContainer}>
        <Image
          source={
            profileImage
              ? { uri: profileImage }
              : require('../../assets/city.jpg') // default image
          }
          style={styles.profileImage}
        />
        <Text style={styles.changeText}>Change Photo</Text>
      </TouchableOpacity>

      {/* User Info */}
      <TextInput
        style={styles.input}
        placeholder="Full Name"
        value={form.fullName}
        onChangeText={(text) => handleChange('fullName', text)}
      />

      <TextInput
        style={styles.input}
        placeholder="Email ID"
        keyboardType="email-address"
        value={form.email}
        onChangeText={(text) => handleChange('email', text)}
      />

      <TextInput
        style={styles.input}
        placeholder="Phone Number"
        keyboardType="phone-pad"
        maxLength={10}
        value={form.phone}
        onChangeText={(text) => handleChange('phone', text)}
      />

      {/* Vehicle Info */}
      <TextInput
        style={styles.input}
        placeholder="Vehicle Number"
        value={form.vehicleNumber}
        onChangeText={(text) => handleChange('vehicleNumber', text)}
      />

      <TextInput
        style={styles.input}
        placeholder="Vehicle Type (Car / Bike / Truck)"
        value={form.vehicleType}
        onChangeText={(text) => handleChange('vehicleType', text)}
      />

      {/* Emergency Contact */}
      <TextInput
        style={styles.input}
        placeholder="Emergency Contact Number"
        keyboardType="phone-pad"
        maxLength={10}
        value={form.emergencyContact}
        onChangeText={(text) => handleChange('emergencyContact', text)}
      />

      {/* Save Button */}
      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Save Changes</Text>
      </TouchableOpacity> 
    </ScrollView>
    <BottomNavBar /> 
    </View>
    
  );
}

const styles = StyleSheet.create({
    mainContainer: {
    flex: 1,
    },
  container: {
    padding: 20,
    backgroundColor: '#fff',
    alignItems: 'center',
    // flexGrow: 1,
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 26
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 8,
    marginTop:15
  },
  changeText: {
    color: '#007BFF',
    fontSize: 14
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
    fontSize: 16
  },
  button: {
    backgroundColor: '#101385ff',
    padding: 15,
    borderRadius: 12,
    width: '100%',
    marginTop: 10
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    textAlign: 'center',
    fontWeight: 'bold'
  }
});
