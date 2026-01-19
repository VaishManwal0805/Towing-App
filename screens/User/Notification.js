import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch
} from "react-native";
import BottomNavbar from "../../components/BottomNavbar";
import { MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import TopBar from "../../components/Header";

export default function NotificationsScreen() {
  const navigation = useNavigation();
  const [notifications, setNotifications] = useState([
    {
      id: "1",
      title: "Tow Request Accepted",
      description: "Your tow request has been accepted. Driver is on the way.",
      time: "10 min ago",
      read: false,
      type: "success",
      icon: "check-circle"
    },
    {
      id: "2",
      title: "Payment Successful",
      description: "Payment of $150 for towing service has been processed.",
      time: "1 hour ago",
      read: true,
      type: "payment",
      icon: "payment"
    },
    {
      id: "3",
      title: "Driver Arriving",
      description: "Your tow truck driver will arrive in 5 minutes.",
      time: "2 hours ago",
      read: true,
      type: "info",
      icon: "local-shipping"
    },
    {
      id: "4",
      title: "Service Completed",
      description: "Your vehicle has been successfully towed to the garage.",
      time: "Yesterday",
      read: true,
      type: "success",
      icon: "done-all"
    },
    {
      id: "5",
      title: "Emergency Alert",
      description: "Emergency services have been notified of your location.",
      time: "2 days ago",
      read: true,
      type: "emergency",
      icon: "emergency"
    },
    {
      id: "6",
      title: "Promotion Available",
      description: "20% off on your next towing service. Limited time offer.",
      time: "3 days ago",
      read: true,
      type: "promo",
      icon: "local-offer"
    }
  ]);

  const [notificationSettings, setNotificationSettings] = useState({
    pushNotifications: true,
    emailNotifications: false,
    smsAlerts: true,
    promotionalOffers: false,
    serviceUpdates: true,
    emergencyAlerts: true
  });

  const toggleNotificationRead = (id) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notif => ({ ...notif, read: true }))
    );
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  const toggleSetting = (setting) => {
    setNotificationSettings(prev => ({
      ...prev,
      [setting]: !prev[setting]
    }));
  };

  const getNotificationColor = (type) => {
    switch(type) {
      case 'success': return '#059669';
      case 'emergency': return '#DC2626';
      case 'payment': return '#2563EB';
      case 'promo': return '#7C3AED';
      default: return '#6B7280';
    }
  };

  return (
    <View style={styles.container}>
      <TopBar
        title="Notifications"
        showBack={true}
        onBackPress={() => navigation.goBack()}
        badgeCount={notifications.filter(n => !n.read).length}
      />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        
        {/* Header Actions */}
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.actionButton} onPress={markAllAsRead}>
            <MaterialIcons name="mark-email-read" size={20} color="#2563EB" />
            <Text style={styles.actionText}>Mark All Read</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton} onPress={clearAllNotifications}>
            <MaterialIcons name="delete-sweep" size={20} color="#DC2626" />
            <Text style={[styles.actionText, { color: '#DC2626' }]}>Clear All</Text>
          </TouchableOpacity>
        </View>

        {/* Unread Count */}
        {notifications.filter(n => !n.read).length > 0 && (
          <View style={styles.unreadBadge}>
            <Text style={styles.unreadText}>
              {notifications.filter(n => !n.read).length} unread notifications
            </Text>
          </View>
        )}

        {/* Notifications List */}
        {notifications.length > 0 ? (
          <View style={styles.notificationsList}>
            {notifications.map((notification) => (
              <TouchableOpacity
                key={notification.id}
                style={[
                  styles.notificationCard,
                  !notification.read && styles.unreadCard
                ]}
                onPress={() => toggleNotificationRead(notification.id)}
              >
                <View style={styles.notificationHeader}>
                  <View style={styles.notificationIconContainer}>
                    <MaterialIcons 
                      name={notification.icon} 
                      size={22} 
                      color={getNotificationColor(notification.type)} 
                    />
                  </View>
                  <View style={styles.notificationContent}>
                    <Text style={styles.notificationTitle}>{notification.title}</Text>
                    <Text style={styles.notificationTime}>{notification.time}</Text>
                  </View>
                  {!notification.read && (
                    <View style={styles.unreadDot} />
                  )}
                </View>
                <Text style={styles.notificationDescription}>
                  {notification.description}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <View style={styles.emptyState}>
            <MaterialIcons name="notifications-off" size={64} color="#9CA3AF" />
            <Text style={styles.emptyTitle}>No Notifications</Text>
            <Text style={styles.emptyText}>
              You're all caught up! New notifications will appear here.
            </Text>
          </View>
        )}

        {/* Notification Settings */}
        <View style={styles.settingsSection}>
          <Text style={styles.sectionTitle}>Notification Settings</Text>
          
          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <MaterialIcons name="notifications" size={22} color="#2563EB" />
              <Text style={styles.settingText}>Push Notifications</Text>
            </View>
            <Switch
              value={notificationSettings.pushNotifications}
              onValueChange={() => toggleSetting('pushNotifications')}
              trackColor={{ false: '#D1D5DB', true: '#93C5FD' }}
              thumbColor={notificationSettings.pushNotifications ? '#2563EB' : '#9CA3AF'}
            />
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <MaterialIcons name="email" size={22} color="#7C3AED" />
              <Text style={styles.settingText}>Email Notifications</Text>
            </View>
            <Switch
              value={notificationSettings.emailNotifications}
              onValueChange={() => toggleSetting('emailNotifications')}
              trackColor={{ false: '#D1D5DB', true: '#C4B5FD' }}
              thumbColor={notificationSettings.emailNotifications ? '#7C3AED' : '#9CA3AF'}
            />
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <MaterialIcons name="sms" size={22} color="#059669" />
              <Text style={styles.settingText}>SMS Alerts</Text>
            </View>
            <Switch
              value={notificationSettings.smsAlerts}
              onValueChange={() => toggleSetting('smsAlerts')}
              trackColor={{ false: '#D1D5DB', true: '#A7F3D0' }}
              thumbColor={notificationSettings.smsAlerts ? '#059669' : '#9CA3AF'}
            />
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <MaterialIcons name="emergency" size={22} color="#DC2626" />
              <Text style={styles.settingText}>Emergency Alerts</Text>
            </View>
            <Switch
              value={notificationSettings.emergencyAlerts}
              onValueChange={() => toggleSetting('emergencyAlerts')}
              trackColor={{ false: '#D1D5DB', true: '#FCA5A5' }}
              thumbColor={notificationSettings.emergencyAlerts ? '#DC2626' : '#9CA3AF'}
            />
          </View>
        </View>

        {/* Bottom Spacing */}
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
  headerActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
    paddingHorizontal: 4,
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: "#F3F4F6",
    borderRadius: 8,
  },
  actionText: {
    fontSize: 14,
    color: "#2563EB",
    fontWeight: "500",
    marginLeft: 6,
  },
  unreadBadge: {
    backgroundColor: "#DBEAFE",
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  unreadText: {
    fontSize: 14,
    color: "#1E40AF",
    fontWeight: "500",
    textAlign: "center",
  },
  notificationsList: {
    marginBottom: 24,
  },
  notificationCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  unreadCard: {
    backgroundColor: "#F0F9FF",
    borderColor: "#93C5FD",
  },
  notificationHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  notificationIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#F3F4F6",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  notificationContent: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 2,
  },
  notificationTime: {
    fontSize: 13,
    color: "#6B7280",
  },
  unreadDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#2563EB",
  },
  notificationDescription: {
    fontSize: 14,
    color: "#4B5563",
    lineHeight: 20,
    paddingLeft: 52, // Align with icon
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
    marginBottom: 24,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#374151",
    marginTop: 16,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: "#6B7280",
    textAlign: "center",
    paddingHorizontal: 20,
  },
  settingsSection: {
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 16,
  },
  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  settingLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  settingText: {
    fontSize: 16,
    color: "#374151",
    marginLeft: 12,
    fontWeight: "500",
  },
  bottomSpacing: {
    height: 20,
  },
});