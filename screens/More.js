import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity
} from "react-native";
import BottomNavbar from "../components/BottomNavbar";
import { MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { Image } from "react-native";




const MenuItems = [
  {
    id: "1",
    title: "Documents",
    icon: "description",
    screen: "Documents"
  },
  {
    id: "2",
    title: "Settings",
    icon: "settings",
    screen: "Settings"
  },
  {
    id: "3",
    title: "FAQ",
    icon: "public",
    screen: "FAQ"
  },
  {
    id: "4",
    title: "Log Out",
    icon: "logout",

  }
];

export default function MoreScreen() {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>

      {/* Content Wrapper */}
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>More</Text>

          <View style={styles.notification}>
            <MaterialIcons name="notifications-none" size={28} color="black" />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>3</Text>
            </View>
          </View>
        </View>

        {/* Profile Card */}
        <TouchableOpacity
          style={styles.profileCard}
          onPress={() => navigation.navigate("Profile")}
        >
          <Image
            source={{
              uri: "https://i.pravatar.cc/150", // dummy image
            }}
            style={styles.avatar}
          />

          <View style={styles.profileInfo}>
            <Text style={styles.name}>Charlotte King</Text>
            <Text style={styles.email}>@charlotteking</Text>

            <View style={styles.editButton}>
              <Text style={styles.editText}>Edit Profile</Text>
            </View>
          </View>
        </TouchableOpacity>


        {/* Menu List */}
        <FlatList
          data={MenuItems}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.item} onPress={() => navigation.navigate(item.screen)}>
              <View style={styles.left}>
                <MaterialIcons name={item.icon} size={24} color="#333" />
                <Text style={styles.itemText}>{item.title}</Text>
              </View>
              <MaterialIcons name="chevron-right" size={26} color="#999" />
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Bottom Navbar (no padding now) */}
      <BottomNavbar />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  content: {
    flex: 1,
    paddingHorizontal: 16,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 35,
  },

  headerTitle: {
    fontSize: 22,
    fontWeight: "600",
  },
  profileCard: {
  flexDirection: "row",
  alignItems: "center",
  backgroundColor: "#f8f8f8",
  padding: 16,
  borderRadius: 14,
  marginBottom: 20,
},

avatar: {
  width: 70,
  height: 70,
  borderRadius: 35,
  marginRight: 14,
},

profileInfo: {
  flex: 1,
},

name: {
  fontSize: 18,
  fontWeight: "600",
  color: "#111",
},

email: {
  fontSize: 14,
  color: "#777",
  marginVertical: 4,
},

editButton: {
  marginTop: 8,
  backgroundColor: "#e53935",
  paddingVertical: 6,
  paddingHorizontal: 14,
  borderRadius: 20,
  alignSelf: "flex-start",
},

editText: {
  color: "#fff",
  fontSize: 13,
  fontWeight: "500",
},


  notification: {
    position: "relative",
  },

  badge: {
    position: "absolute",
    right: -4,
    top: -4,
    backgroundColor: "red",
    width: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: "center",
    alignItems: "center",
  },

  badgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "bold",
  },

  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },

  left: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  itemText: {
    fontSize: 16,
    color: "#333",
  },
});
