import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions
} from "react-native";
import BottomNavbar from "../../components/BottomNavbar";
import { MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import TopBar from "../../components/Header";

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const navigation = useNavigation();

  const quickActions = [
    {
      id: "1",
      title: "Request Tow",
      icon: "local-taxi",
      color: "#FF6B6B", // Vibrant coral red
      screen: "RequestTow"
    },
    {
      id: "2",
      title: "My Vehicles",
      icon: "directions-car",
      color: "#4ECDC4", // Teal
      screen: "MyVehicles"
    },
    {
      id: "3",
      title: "Track Tow",
      icon: "location-on",
      color: "#45B7D1", // Sky blue
      screen: "TrackTow"
    },
    {
      id: "4",
      title: "Emergency",
      icon: "emergency",
      color: "#FF6B6B", // Same red for urgency
      screen: "Emergency"
    }
  ];

  const stats = [
    { id: "1", value: "24/7", label: "Service Available", icon: "access-time", color: "#FFA726" },
    { id: "2", value: "15 min", label: "Avg Response", icon: "timer", color: "#66BB6A" },
    { id: "3", value: "98%", label: "Satisfaction", icon: "thumb-up", color: "#42A5F5" },
  ];

  return (
    <View style={styles.container}>
      <TopBar
        title="TowAssist"
        badgeCount={2}
        onNotificationPress={() => {
          try {
            navigation.navigate('Notifications');
          } catch (error) {
            // Fallback if screen doesn't exist
            console.log("Notifications screen not set up");
          }
        }}
      />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <Text style={styles.welcomeText}>Hello, Charlotte!</Text>
          <Text style={styles.tagline}>We're here for your roadside needs</Text>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          {stats.map((stat) => (
            <View key={stat.id} style={styles.statCard}>
              <View style={[styles.statIcon, { backgroundColor: stat.color + '20' }]}>
                <MaterialIcons name={stat.icon} size={22} color={stat.color} />
              </View>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Quick Actions - Larger Cards */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionsGrid}>
          {quickActions.map((action) => (
            <TouchableOpacity 
              key={action.id}
              style={[styles.actionCard, { borderLeftColor: action.color }]}
              onPress={() => navigation.navigate(action.screen)}
              activeOpacity={0.8}
            >
              <View style={[styles.actionIcon, { backgroundColor: action.color }]}>
                <MaterialIcons name={action.icon} size={28} color="#FFFFFF" />
              </View>
              <Text style={styles.actionTitle}>{action.title}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Status Banner */}
        <View style={styles.statusBanner}>
          <View style={styles.statusHeader}>
            <MaterialIcons name="verified" size={24} color="#66BB6A" />
            <Text style={styles.statusTitle}>Premium Member</Text>
          </View>
          <Text style={styles.statusText}>
            All services active • Renews Dec 2024
          </Text>
        </View>

        {/* Recent Activity */}
        <View style={styles.recentSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Activity</Text>
            <TouchableOpacity>
              <Text style={styles.viewAll}>View All</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.activityCard}>
            <View style={styles.activityItem}>
              <View style={styles.activityDot} />
              <View style={styles.activityContent}>
                <Text style={styles.activityTitle}>Tow Service Completed</Text>
                <Text style={styles.activityTime}>Oct 15 • 3:45 PM</Text>
              </View>
              <MaterialIcons name="chevron-right" size={20} color="#9CA3AF" />
            </View>
            
            <View style={styles.activityItem}>
              <View style={[styles.activityDot, { backgroundColor: '#FFA726' }]} />
              <View style={styles.activityContent}>
                <Text style={styles.activityTitle}>Payment Processed</Text>
                <Text style={styles.activityTime}>Oct 10 • 10:30 AM</Text>
              </View>
              <MaterialIcons name="chevron-right" size={20} color="#9CA3AF" />
            </View>
          </View>
        </View>

        {/* Need Help? */}
        <TouchableOpacity style={styles.helpCard}>
          <View style={styles.helpContent}>
            <MaterialIcons name="help-outline" size={28} color="#42A5F5" />
            <View style={styles.helpText}>
              <Text style={styles.helpTitle}>Need Help?</Text>
              <Text style={styles.helpSubtitle}>Contact our support team</Text>
            </View>
          </View>
          <MaterialIcons name="arrow-forward" size={22} color="#42A5F5" />
        </TouchableOpacity>

        <View style={styles.bottomSpacing} />
      </ScrollView>
      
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
    padding: 16,
  },
  heroSection: {
    marginBottom: 24,
  },
  welcomeText: {
    fontSize: 32,
    fontWeight: "800",
    color: "#2D3436",
    marginBottom: 4,
  },
  tagline: {
    fontSize: 16,
    color: "#636E72",
    fontWeight: "500",
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 28,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#F8F9FA",
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 4,
    alignItems: "center",
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  statValue: {
    fontSize: 20,
    fontWeight: "700",
    color: "#2D3436",
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 12,
    color: "#636E72",
    textAlign: "center",
    fontWeight: "500",
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#2D3436",
    marginBottom: 16,
  },
  actionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  actionCard: {
    width: "48%",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: "#FF6B6B",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#2D3436",
  },
  statusBanner: {
    backgroundColor: "#E3F2FD",
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
  },
  statusHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  statusTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1976D2",
    marginLeft: 8,
  },
  statusText: {
    fontSize: 14,
    color: "#1976D2",
    fontWeight: "500",
  },
  recentSection: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  viewAll: {
    fontSize: 14,
    color: "#42A5F5",
    fontWeight: "600",
  },
  activityCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  activityItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
  },
  activityDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#66BB6A",
    marginRight: 12,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#2D3436",
    marginBottom: 2,
  },
  activityTime: {
    fontSize: 13,
    color: "#636E72",
  },
  helpCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#E3F2FD",
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
  },
  helpContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  helpText: {
    marginLeft: 12,
  },
  helpTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1976D2",
    marginBottom: 2,
  },
  helpSubtitle: {
    fontSize: 14,
    color: "#1976D2",
  },
  bottomSpacing: {
    height: 80,
  },
});