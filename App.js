import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

const Stack = createNativeStackNavigator();
// import your screens
import HomeScreen from "./screens/User/Home";
import MoreScreen from "./screens/User/More";
import ProfileScreen from "./screens/User/Profile";
import HotZoneScreen from "./screens/User/HotZone";
import SignInScreen from "./screens/User/SignInScreen";
import SplashScreen from "./screens/User/SplashScreen";
import SignUpScreen from "./screens/User/SignUpScreen";
import EditProfileScreen from "./screens/User/EditProfile";
import GuidelinesScreen from "./screens/User/ParkingGuidelines";
import NotificationsScreen from './screens/User/Notification';

export default class App extends React.Component {
  render() {
    return (
     <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen 
          name="Notifications" 
          component={NotificationsScreen}
          options={{ headerShown: false }}
        />
       <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="SignIn" component={SignInScreen} />
      <Stack.Screen name="SignUp" component={SignUpScreen} />
         <Stack.Screen name="Home" component={HomeScreen} />
         <Stack.Screen name="EditProfile" component={EditProfileScreen} />
        <Stack.Screen name="More" component={MoreScreen} />
        <Stack.Screen name="Notification" component={NotificationsScreen} />
        <Stack.Screen name="ParkingGuidelines" component={GuidelinesScreen} />
        <Stack.Screen name="HotZone" component={HotZoneScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} /> 
      </Stack.Navigator>
    </NavigationContainer>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
