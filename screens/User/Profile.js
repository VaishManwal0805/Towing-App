import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import BottomNavBar from "../../components/BottomNavbar";

export default function ProfileScreen() {
  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Profile</Text>

        <View style={styles.headerIcons}>
          <Ionicons name="notifications-outline" size={22} color="#fff" />
          <MaterialIcons name="local-shipping" size={22} color="#fff" />
        </View>
      </View>

      {/* Profile Card */}
      <View style={styles.profileCard}>
        <Image
          source={{
            uri: "https://i.imgur.com/1X4pK6B.png", // towing driver image
          }}
          style={styles.profileImage}
        />

        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.connectBtn}>
            <Text style={styles.connectText}>REQUEST TOW</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.messageBtn}>
            <Text style={styles.messageText}>MESSAGE</Text>
          </TouchableOpacity>
        </View>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>350+</Text>
            <Text style={styles.statLabel}>Tows</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>4.8⭐</Text>
            <Text style={styles.statLabel}>Rating</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>8 yrs</Text>
            <Text style={styles.statLabel}>Experience</Text>
          </View>
        </View>

        {/* Info */}
        <Text style={styles.name}>Rohit Sharma, 32</Text>
        <Text style={styles.location}>Pune, Maharashtra</Text>

        <Text style={styles.description}>
          Professional towing vehicle operator providing 24/7 roadside
          assistance, emergency towing, and vehicle recovery services across
          highways and city areas.
        </Text>

        <Text style={styles.showMore}>Show more</Text>
      </View>

      {/* Vehicle Album */}
      <View style={styles.albumSection}>
        <View style={styles.albumHeader}>
          <Text style={styles.albumTitle}>Vehicles</Text>
          <Text style={styles.viewAll}>View All</Text>
        </View>

        <View style={styles.albumImages}>
          <Image
            source={{ uri: "https://i.imgur.com/2nCt3Sbl.jpg" }}
            style={styles.albumImage}
          />
          <Image
            source={{ uri: "https://i.imgur.com/5tj6S7Ol.jpg" }}
            style={styles.albumImage}
          />
          <Image
            source={{ uri: "https://i.imgur.com/9Xq4R9Bl.jpg" }}
            style={styles.albumImage}
          />
        </View>
      </View>
      <BottomNavBar/>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#5B3CC4",
  },

  header: {
    paddingTop: 50,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  headerTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },

  headerIcons: {
    flexDirection: "row",
    gap: 15,
  },

  profileCard: {
    backgroundColor: "#fff",
    marginTop: 222,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 20,
    alignItems: "center",
  },

  profileImage: {
    width: 110,
    height: 110,
    borderRadius: 55,
    marginTop: -70,
  },

  actionButtons: {
    flexDirection: "row",
    marginTop: 15,
    gap: 10,
  },

  connectBtn: {
    backgroundColor: "#00C2FF",
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 8,
  },

  connectText: {
    color: "#fff",
    fontWeight: "600",
  },

  messageBtn: {
    backgroundColor: "#1E2A5A",
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 8,
  },

  messageText: {
    color: "#fff",
    fontWeight: "600",
  },

  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginVertical: 20,
  },

  statItem: {
    alignItems: "center",
  },

  statNumber: {
    fontSize: 16,
    fontWeight: "700",
  },

  statLabel: {
    fontSize: 12,
    color: "#777",
  },

  name: {
    fontSize: 20,
    fontWeight: "700",
    marginTop: 5,
  },

  location: {
    fontSize: 14,
    color: "#777",
    marginVertical: 5,
  },

  description: {
    textAlign: "center",
    color: "#666",
    fontSize: 13,
    marginTop: 10,
  },

  showMore: {
    color: "#5B3CC4",
    marginTop: 8,
    fontWeight: "600",
  },

  albumSection: {
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    paddingBottom: 30,
  },

  albumHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 15,
  },

  albumTitle: {
    fontSize: 16,
    fontWeight: "700",
  },

  viewAll: {
    color: "#5B3CC4",
    fontWeight: "600",
  },

  albumImages: {
    flexDirection: "row",
    gap: 10,
  },

  albumImage: {
    width: 100,
    height: 80,
    borderRadius: 10,
  },
});