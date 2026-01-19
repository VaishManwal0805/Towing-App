import React from "react";
import { View, Pressable, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

export default function BottomNavBar() {
  const navigation = useNavigation(); 
  return (
    <View style={styles.NavContainer}>
      <View style={styles.NavBar}>

        {/* Home */}
        <Pressable
          onPress={() => navigation.navigate("Home")}
          style={styles.IconBehave}
          android_ripple={{ borderless: true, radius: 50 }}
        >
          <MaterialIcons name="home" size={26} color="#fff" />
        </Pressable>

        {/* SOS */}
        <Pressable
          onPress={() => navigation.navigate("SOS")}
          style={styles.IconBehave}
          android_ripple={{ borderless: true, radius: 50 }}
        >
          <MaterialIcons name="sos" size={26} color="#fff" />
        </Pressable>

        {/* Location */}
        <Pressable
          onPress={() => navigation.navigate("HotZone")}
          style={styles.IconBehave}
          android_ripple={{ borderless: true, radius: 50 }}
        >
          <MaterialIcons name="location-on" size={26} color="#fff" />
        </Pressable>

        {/* Receipts */}
        <Pressable
          onPress={() => navigation.navigate("ParkingGuidelines")}
          style={styles.IconBehave}
          android_ripple={{ borderless: true, radius: 50 }}
        >
          <MaterialIcons name="receipt-long" size={26} color="#fff" />
        </Pressable>

        {/* Profile */}
        <Pressable
          onPress={() => navigation.navigate("More")}
          style={styles.IconBehave}
          android_ripple={{ borderless: true, radius: 50 }}
        >
          <MaterialIcons name="menu" size={26} color="#fff" />
        </Pressable>

      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  NavContainer: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  NavBar: {
    flexDirection: "row",
    backgroundColor: "#0a0238ff",
    width: "100%",
    height: 60,
    // borderRadius: 30,
    alignItems: "center",
    justifyContent: "space-around",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
  IconBehave: { 
    flex: 1, 
    alignItems: "center", 
    justifyContent: "center" 
  },
});