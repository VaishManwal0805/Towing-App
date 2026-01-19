import React, { useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Animated,
  Dimensions,
  Platform
} from "react-native";
import BottomNavbar from "../../components/BottomNavbar";
import TopBar from "../../components/Header";
import { useNavigation } from "@react-navigation/native";

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function GuidelinesScreen() {
  const navigation = useNavigation();
  
  // Animation values for each card
  const card1Anim = useRef(new Animated.Value(SCREEN_WIDTH)).current;
  const card2Anim = useRef(new Animated.Value(-SCREEN_WIDTH)).current;
  const card3Anim = useRef(new Animated.Value(SCREEN_WIDTH)).current;
  const card4Anim = useRef(new Animated.Value(-SCREEN_WIDTH)).current;
  
  // 3D rotation animation values
  const rotateY1 = useRef(new Animated.Value(0)).current;
  const rotateY2 = useRef(new Animated.Value(0)).current;
  const rotateY3 = useRef(new Animated.Value(0)).current;
  const rotateY4 = useRef(new Animated.Value(0)).current;
  
  // Card scale values for press effect
  const scale1 = useRef(new Animated.Value(1)).current;
  const scale2 = useRef(new Animated.Value(1)).current;
  const scale3 = useRef(new Animated.Value(1)).current;
  const scale4 = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Entrance animations for cards
    Animated.stagger(200, [
      Animated.parallel([
        Animated.spring(card1Anim, {
          toValue: 0,
          tension: 60,
          friction: 8,
          useNativeDriver: true,
        }),
        Animated.timing(rotateY1, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.spring(card2Anim, {
          toValue: 0,
          tension: 60,
          friction: 8,
          useNativeDriver: true,
        }),
        Animated.timing(rotateY2, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.spring(card3Anim, {
          toValue: 0,
          tension: 60,
          friction: 8,
          useNativeDriver: true,
        }),
        Animated.timing(rotateY3, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.spring(card4Anim, {
          toValue: 0,
          tension: 60,
          friction: 8,
          useNativeDriver: true,
        }),
        Animated.timing(rotateY4, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, []);

  // Create interpolated rotation for 3D effect
  const createRotateY = (animValue) => {
    return animValue.interpolate({
      inputRange: [0, 1],
      outputRange: ['0deg', '360deg']
    });
  };

  // Create press animation function
  const handlePressIn = (scaleAnim) => {
    Animated.spring(scaleAnim, {
      toValue: 0.98,
      tension: 300,
      friction: 4,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = (scaleAnim) => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      tension: 300,
      friction: 4,
      useNativeDriver: true,
    }).start();
  };

  // Animation styles for each card
  const card1Style = {
    transform: [
      { translateX: card1Anim },
      { rotateY: createRotateY(rotateY1) },
      { scale: scale1 },
      { perspective: 1000 } // Important for 3D effect
    ],
  };

  const card2Style = {
    transform: [
      { translateX: card2Anim },
      { rotateY: createRotateY(rotateY2) },
      { scale: scale2 },
      { perspective: 1000 }
    ],
  };

  const card3Style = {
    transform: [
      { translateX: card3Anim },
      { rotateY: createRotateY(rotateY3) },
      { scale: scale3 },
      { perspective: 1000 }
    ],
  };

  const card4Style = {
    transform: [
      { translateX: card4Anim },
      { rotateY: createRotateY(rotateY4) },
      { scale: scale4 },
      { perspective: 1000 }
    ],
  };

  return (
    <View style={styles.maincontainer}>
      <TopBar
        title="Parking Guidelines"
        badgeCount={3}
        onNotificationPress={() => navigation.navigate('Notifications')}
      />
      
      <ScrollView 
        style={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Parking Guidelines</Text>
        
        {/* Card 1 - From Right */}
        <Animated.View 
          style={[styles.card, styles.card3D, card1Style]}
          onStartShouldSetResponder={() => true}
          onResponderStart={() => handlePressIn(scale1)}
          onResponderEnd={() => handlePressOut(scale1)}
          onResponderRelease={() => handlePressOut(scale1)}
        >
          <Text style={styles.cardTitle}>🟢 Allowed Parking</Text>
          <Text style={styles.item}>✔ Designated parking areas</Text>
          <Text style={styles.item}>✔ Society-approved parking slots</Text>
          <Text style={styles.item}>✔ Roads where parking signs permit</Text>
        </Animated.View>
        
        {/* Card 2 - From Left */}
        <Animated.View 
          style={[styles.card, styles.card3D, card2Style]}
          onStartShouldSetResponder={() => true}
          onResponderStart={() => handlePressIn(scale2)}
          onResponderEnd={() => handlePressOut(scale2)}
          onResponderRelease={() => handlePressOut(scale2)}
        >
          <Text style={styles.cardTitle}>🔴 No Parking Zones</Text>
          <Text style={styles.item}>✖ Near bus stops</Text>
          <Text style={styles.item}>✖ On footpaths</Text>
          <Text style={styles.item}>✖ Near junctions & signals</Text>
        </Animated.View>
        
        {/* Card 3 - From Right */}
        <Animated.View 
          style={[styles.card, styles.card3D, card3Style]}
          onStartShouldSetResponder={() => true}
          onResponderStart={() => handlePressIn(scale3)}
          onResponderEnd={() => handlePressOut(scale3)}
          onResponderRelease={() => handlePressOut(scale3)}
        >
          <Text style={styles.cardTitle}>⚠ Important Notes</Text>
          <Text style={styles.item}>• Vehicles may be towed</Text>
          <Text style={styles.item}>• Fine may be imposed</Text>
          <Text style={styles.item}>• Alerts are preventive only</Text>
        </Animated.View>
        
        {/* Card 4 - From Left */}
        <Animated.View 
          style={[styles.card, styles.card3D, card4Style]}
          onStartShouldSetResponder={() => true}
          onResponderStart={() => handlePressIn(scale4)}
          onResponderEnd={() => handlePressOut(scale4)}
          onResponderRelease={() => handlePressOut(scale4)}
        >
          <Text style={styles.cardTitle}>ℹ Legal Reference</Text>
          <Text style={styles.item}>Motor Vehicles Act, 1988</Text>
          <Text style={styles.item}>Rules of the Road Regulations, 1989</Text>
        </Animated.View>
        
        {/* Add some extra spacing at bottom */}
        <View style={styles.bottomSpacing} />
      </ScrollView>
      
      <BottomNavbar />
    </View>
  );
}

const styles = StyleSheet.create({
  maincontainer: {
    flex: 1,
    backgroundColor: "#fff",
  },
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    padding: 15,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 25,
    textAlign: "center",
    color: "#2c3e50",
    textShadowColor: 'rgba(0, 0, 0, 0.1)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
  card3D: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    // Enhanced shadow for 3D effect
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#2c3e50",
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  item: {
    fontSize: 15,
    marginVertical: 5,
    color: "#34495e",
    lineHeight: 22,
    paddingLeft: 5,
  },
  bottomSpacing: {
    height: 30,
  },
});