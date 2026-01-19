import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity
} from "react-native";
import BottomNavbar from "../../components/BottomNavbar";
import { MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { Image } from "react-native";
import TopBar from "../../components/Header";

const MenuItems = [
  {
    id: "1",
    title: "Documents",
    icon: "description",
    screen: "Documents",
    color: "#2563EB", // Blue - Trust, Professionalism
  },
  {
    id: "2",
    title: "History",
    icon: "history",
    screen: "History",
    color: "#059669", // Green - Growth, Stability
  },
  {
    id: "3",
    title: "Settings",
    icon: "settings",
    screen: "Settings",
    color: "#7C3AED", // Purple - Wisdom, Creativity
  },
  {
    id: "4",
    title: "FAQ",
    icon: "help-outline",
    screen: "FAQ",
    color: "#DC2626", // Red - Attention, Importance
  },
  {
    id: "5",
    title: "Log Out",
    icon: "logout",
    color: "#4B5563", // Gray - Neutral, Calm
  }
];

export default function MoreScreen() {
  const navigation = useNavigation();
  
  const handleItemPress = (item) => {
    if (item.screen) {
      navigation.navigate(item.screen);
    } else if (item.title === "Log Out") {
      console.log("Logging out...");
    }
  };

  return (
    <View style={styles.container}>
      <TopBar
        title="More"
        badgeCount={3}
        onNotificationPress={() => navigation.navigate('Notifications')}
      />
      
      <View style={styles.content}>
        {/* Profile Section */}
        <View style={styles.profileSection}>
          <Image
            source={{ uri: "https://i.pravatar.cc/150" }}
            style={styles.avatar}
          />
          <Text style={styles.name}>Charlotte King</Text>
          <Text style={styles.email}>charlotte.king@example.com</Text>
          
          <TouchableOpacity
            style={styles.editButton}
            onPress={() => navigation.navigate("EditProfile")}
          >
            <Text style={styles.editText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* Menu List */}
        <View style={styles.menuContainer}>
          {MenuItems.map((item) => (
            <TouchableOpacity 
              key={item.id}
              style={styles.menuItem}
              onPress={() => handleItemPress(item)}
            >
              <View style={styles.menuItemLeft}>
                <View style={[styles.iconWrapper, { backgroundColor: item.color + '20' }]}>
                  <MaterialIcons name={item.icon} size={20} color={item.color} />
                </View>
                <Text style={styles.menuText}>{item.title}</Text>
              </View>
              <MaterialIcons name="chevron-right" size={22} color="#9CA3AF" />
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <BottomNavbar />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  content: {
    flex: 1,
    padding: 20,
  },
  
  // Profile Section
  profileSection: {
    alignItems: "center",
    marginBottom: 30,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 12,
  },
  name: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 4,
  },
  email: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 16,
  },
  editButton: {
    backgroundColor: "#2563EB",
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 8,
  },
  editText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "500",
  },
  
  // Menu Items
  menuContainer: {
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    overflow: "hidden",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  menuItemLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  menuText: {
    fontSize: 16,
    color: "#374151",
    fontWeight: "500",
  },
});