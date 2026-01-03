import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import BottomNavBar from './components/BottomNavbar';
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

const Stack = createNativeStackNavigator();
// import your screens
import HomeScreen from "./screens/Home";
import MoreScreen from "./screens/More";
import ProfileScreen from "./screens/Profile";
import HotZoneScreen from "./screens/HotZone";

export default class App extends React.Component {
  // state = {
  //   screenText: 'Press a button',
  // };

  // changeText = (text) => {
  //   console.log(text + ' is pressed');
  //   this.setState({ screenText: text });
  // };
  
  

  render() {
    return (
     <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="More" component={MoreScreen} />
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
