// SimpleSplashScreen.js
import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Easing,
  Image,
  Dimensions
} from 'react-native';

const { width } = Dimensions.get('window');

const SimpleSplashScreen = ({ onAnimationComplete }) => {
  const scaleValue = useRef(new Animated.Value(0)).current;
  const fadeValue = useRef(new Animated.Value(0)).current;
  const rotateValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Sequence of animations
    Animated.sequence([
      // Logo scale animation
      Animated.timing(scaleValue, {
        toValue: 1,
        duration: 800,
        easing: Easing.elastic(1.5),
        useNativeDriver: true,
      }),
      // Rotation animation for hook
      Animated.timing(rotateValue, {
        toValue: 1,
        duration: 500,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
      // Fade in text
      Animated.timing(fadeValue, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start(() => {
      // Call completion callback after 1 second
      setTimeout(() => {
        if (onAnimationComplete) {
          onAnimationComplete();
        }
      }, 1000);
    });
  }, []);

  const rotateInterpolate = rotateValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  return (
    <View style={styles.container}>
      {/* Animated Logo */}
      <Animated.View
        style={[
          styles.logoContainer,
          {
            transform: [{ scale: scaleValue }],
          },
        ]}
      >
        <View style={styles.truckLogo}>
          <View style={styles.truckIcon} />
          <Animated.View
            style={[
              styles.hookIcon,
              {
                transform: [{ rotate: rotateInterpolate }],
              },
            ]}
          />
        </View>
      </Animated.View>

      {/* Animated Text */}
      <Animated.View style={[styles.textContainer, { opacity: fadeValue }]}>
        <Text style={styles.title}>RoadRescue</Text>
        <Text style={styles.subtitle}>Your Trusted Tow Partner</Text>
      </Animated.View>

      {/* Loading Dots */}
      <View style={styles.dotsContainer}>
        {[0, 1, 2].map((index) => (
          <Animated.View
            key={index}
            style={[
              styles.dot,
              {
                opacity: fadeValue,
                transform: [
                  {
                    translateY: fadeValue.interpolate({
                      inputRange: [0, 0.5, 1],
                      outputRange: [0, -10, 0],
                    }),
                  },
                ],
              },
            ]}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1A2E',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    marginBottom: 40,
  },
  truckLogo: {
    width: 120,
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
  },
  truckIcon: {
    width: 100,
    height: 60,
    backgroundColor: '#FF9A3D',
    borderRadius: 15,
    position: 'absolute',
  },
  hookIcon: {
    width: 40,
    height: 40,
    borderWidth: 5,
    borderColor: '#FFD166',
    borderRadius: 20,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    position: 'absolute',
    right: -10,
  },
  textContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FFF',
    letterSpacing: 1.5,
  },
  subtitle: {
    fontSize: 16,
    color: '#FFD166',
    marginTop: 8,
    letterSpacing: 1,
  },
  dotsContainer: {
    flexDirection: 'row',
    marginTop: 40,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#FF6B35',
    marginHorizontal: 6,
  },
});

export default SimpleSplashScreen;