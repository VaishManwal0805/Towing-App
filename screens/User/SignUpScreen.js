import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Animated,
  Dimensions,
  Alert,
  ActivityIndicator,
  Platform,
  Modal
} from "react-native";
import axios from "axios";

const { width } = Dimensions.get('window');

// API Configuration
const API_BASE_URL = "http://10.170.110.161:8000"; // iOS simulator

console.log("Connecting to API:", API_BASE_URL);

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  }
});

export default function SignUpScreen({ navigation }) {
  const [userType, setUserType] = useState(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [showVehicleTypeModal, setShowVehicleTypeModal] = useState(false);
  const [showBrandModal, setShowBrandModal] = useState(false);
  const [showModelModal, setShowModelModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(false);
  const [apiStatus, setApiStatus] = useState({ connected: null, message: "Connecting..." });

  // Vehicle data states
  const [vehicleData, setVehicleData] = useState({
    vehicleTypes: [],
    brands: [],
    models: []
  });

  // Form states
  const [ownerData, setOwnerData] = useState({
    fullName: "", email: "", mobile: "", vehicleNumber: "",
    vehicleType: "", vehicleBrand: "", vehicleModel: "",
    password: "", confirmPassword: ""
  });

  const [operatorData, setOperatorData] = useState({
    companyName: "", ownerName: "", email: "", mobile: "",
    businessAddress: "", licenseNumber: "", password: "", confirmPassword: ""
  });

  const slideAnim = useState(new Animated.Value(0))[0];

  // Initialize API connection and load vehicle types
  useEffect(() => {
    console.log("SignUpScreen mounted");
    initializeApp();
  }, []);

  const initializeApp = async () => {
    try {
      setApiStatus({ connected: null, message: "Connecting to API..." });

      // Test API connection
      const healthResponse = await api.get('/health');
      console.log("API Health:", healthResponse.data);

      // Load vehicle types from API
      await loadVehicleTypes();

      setApiStatus({ connected: true, message: "API Connected ✓" });

    } catch (error) {
      console.error("API Connection Error:", error.message);
      setApiStatus({
        connected: false,
        message: `Connection failed: ${error.message}`
      });
    }
  };

  // Load vehicle types from API
  const loadVehicleTypes = async () => {
    try {
      console.log("Loading vehicle types from API...");
      const response = await api.get('/api/vehicle/types');
      console.log("Vehicle types response:", response.data);

      if (response.data && Array.isArray(response.data)) {
        setVehicleData(prev => ({
          ...prev,
          vehicleTypes: response.data
        }));
      } else {
        console.error("Invalid vehicle types response:", response.data);
      }
    } catch (error) {
      console.error("Error loading vehicle types:", error.message);
    }
  };

  // Helper function to extract array from API response
  const extractArrayFromResponse = (response) => {
    if (!response) return [];

    // If backend returns: { brands: [...] }
    if (response.brands && Array.isArray(response.brands)) {
      return response.brands;
    }

    // If backend returns: { models: [...] }
    if (response.models && Array.isArray(response.models)) {
      return response.models;
    }

    // If backend returns: { brands: {0:"Tata",1:"Honda"} }
    if (response.brands && typeof response.brands === "object") {
      return Object.values(response.brands);
    }

    if (response.models && typeof response.models === "object") {
      return Object.values(response.models);
    }

    return [];
  };
  // Load brands for selected vehicle type
  const fetchBrands = async (vehicleType) => {
    try {
      setLoadingData(true);

      console.log("Fetching brands for:", vehicleType);

      const res = await api.get(
        `/api/vehicle/brands/${vehicleType.toLowerCase()}`
      );

      console.log("Brands API response:", res.data);

      const brands = extractArrayFromResponse(res.data);

      setVehicleData(prev => ({
        ...prev,
        brands,
        models: []
      }));

      if (brands.length === 0) {
        Alert.alert("No Brands Found", "No brands available for this vehicle type.");
      }

    } catch (err) {
      console.log("Brand fetch error:", err.message);
      setVehicleData(prev => ({ ...prev, brands: [] }));
    } finally {
      setLoadingData(false);
    }
  };


  // Load brands for selected vehicle type
  const handleVehicleTypeSelect = async (type) => {
    console.log(`Selected vehicle type: ${type}`);

    setOwnerData(prev => ({
      ...prev,
      vehicleType: type,
      vehicleBrand: "",
      vehicleModel: ""
    }));

    setShowVehicleTypeModal(false);

    // Clear old data
    setVehicleData(prev => ({
      ...prev,
      brands: [],
      models: []
    }));

    // ✅ FETCH BRANDS HERE
    fetchBrands(type);
  };


  // Load models for selected brand
  const handleBrandSelect = async (brand) => {
    console.log(`Selected brand: ${brand}`);

    // Update brand and clear model
    setOwnerData(prev => ({
      ...prev,
      vehicleBrand: brand,
      vehicleModel: ''
    }));

    // Close brand modal
    setShowBrandModal(false);

    // Clear previous models
    setVehicleData(prev => ({ ...prev, models: [] }));

    if (!ownerData.vehicleType) {
      Alert.alert("Error", "Please select vehicle type first");
      return;
    }

    setLoadingData(true);

    try {
      console.log(`Loading models for ${brand} (${ownerData.vehicleType})...`);

      const response = await api.get(
        `/api/vehicle/models/${ownerData.vehicleType.toLowerCase()}/${encodeURIComponent(brand)}`
      );

      console.log(`Models API raw response:`, response.data);

      const models = extractArrayFromResponse(response.data);
      console.log(`Extracted models:`, models);

      if (models.length === 0) {
        Alert.alert(
          "No Models Found",
          `No models available for ${brand}. Please select another brand.`
        );
        return;
      }

      // Update models in state
      setVehicleData(prev => ({ ...prev, models }));

      // Open model modal automatically
      setTimeout(() => {
        setShowModelModal(true);
      }, 300);

    } catch (error) {
      console.error(`Error loading models:`, error.message);
      Alert.alert(
        "Server Error",
        `Could not load models for ${brand}. Please try again.`
      );
    } finally {
      setLoadingData(false);
    }
  };

  // User Type Selection
  const selectUserType = (type) => {
    console.log("User selected type:", type);
    setUserType(type);
    setCurrentStep(1);
    slideAnim.setValue(width);
    Animated.spring(slideAnim, {
      toValue: 0,
      tension: 50,
      friction: 8,
      useNativeDriver: true,
    }).start();
  };

  const handleBack = () => {
    if (currentStep === 1) {
      Animated.timing(slideAnim, {
        toValue: width,
        duration: 300,
        useNativeDriver: true,
      }).start(() => {
        setUserType(null);
      });
    } else {
      goToStep(currentStep - 1, true);
    }
  };

  const goToStep = (stepNumber, goBack = false) => {
    const fromValue = goBack ? -width : width;
    slideAnim.setValue(fromValue);

    Animated.spring(slideAnim, {
      toValue: 0,
      tension: 50,
      friction: 8,
      useNativeDriver: true,
    }).start(() => {
      setCurrentStep(stepNumber);
    });
  };

  // Validation Functions
  const validateStep1 = () => {
    if (userType === 'vehicle_owner') {
      if (!ownerData.fullName.trim()) {
        Alert.alert("Error", "Please enter your full name");
        return false;
      }
      if (!ownerData.email.trim()) {
        Alert.alert("Error", "Please enter your email");
        return false;
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(ownerData.email)) {
        Alert.alert("Error", "Please enter a valid email address");
        return false;
      }
      if (ownerData.mobile.length !== 10) {
        Alert.alert("Error", "Please enter a valid 10-digit mobile number");
        return false;
      }
      return true;
    } else {
      if (!operatorData.companyName.trim()) {
        Alert.alert("Error", "Please enter company name");
        return false;
      }
      if (!operatorData.ownerName.trim()) {
        Alert.alert("Error", "Please enter owner name");
        return false;
      }
      if (!operatorData.email.trim()) {
        Alert.alert("Error", "Please enter email address");
        return false;
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(operatorData.email)) {
        Alert.alert("Error", "Please enter a valid email address");
        return false;
      }
      return true;
    }
  };

  const validateStep2 = () => {
    if (userType === 'vehicle_owner') {
      if (!ownerData.vehicleNumber.trim()) {
        Alert.alert("Error", "Please enter vehicle number");
        return false;
      }
      const vehicleRegex = /^[A-Z]{2}[0-9]{2}[A-Z]{1,2}[0-9]{4}$/;
      if (!vehicleRegex.test(ownerData.vehicleNumber.toUpperCase())) {
        Alert.alert("Error", "Please enter a valid vehicle number (e.g., MH12AB1234)");
        return false;
      }
      if (!ownerData.vehicleType.trim()) {
        Alert.alert("Error", "Please select vehicle type");
        return false;
      }
      if (!ownerData.vehicleBrand.trim()) {
        Alert.alert("Error", "Please select vehicle brand");
        return false;
      }
      if (!ownerData.vehicleModel.trim()) {
        Alert.alert("Error", "Please select vehicle model");
        return false;
      }
      if (ownerData.password.length < 6) {
        Alert.alert("Error", "Password must be at least 6 characters");
        return false;
      }
      if (ownerData.password !== ownerData.confirmPassword) {
        Alert.alert("Error", "Passwords do not match");
        return false;
      }
      return true;
    } else {
      if (operatorData.mobile.length !== 10) {
        Alert.alert("Error", "Please enter a valid 10-digit mobile number");
        return false;
      }
      if (!operatorData.businessAddress.trim()) {
        Alert.alert("Error", "Please enter business address");
        return false;
      }
      if (!operatorData.licenseNumber.trim()) {
        Alert.alert("Error", "Please enter license number");
        return false;
      }
      if (operatorData.password.length < 6) {
        Alert.alert("Error", "Password must be at least 6 characters");
        return false;
      }
      if (operatorData.password !== operatorData.confirmPassword) {
        Alert.alert("Error", "Passwords do not match");
        return false;
      }
      return true;
    }
  };

  const handleNext = () => {
    console.log("Next button pressed, current step:", currentStep);
    if (currentStep === 1) {
      if (validateStep1()) {
        goToStep(2);
      }
    } else if (currentStep === 2) {
      if (validateStep2()) {
        handleSubmit();
      }
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    console.log("Submitting registration for user type:", userType);

    try {
      let registrationData;

      if (userType === 'vehicle_owner') {
        registrationData = {
          user_type: "vehicle_owner",
          full_name: ownerData.fullName,
          email: ownerData.email,
          mobile: ownerData.mobile,
          vehicle_number: ownerData.vehicleNumber.toUpperCase(),
          vehicle_type: ownerData.vehicleType,
          vehicle_brand: ownerData.vehicleBrand,
          vehicle_model: ownerData.vehicleModel,
          password: ownerData.password,
          confirm_password: ownerData.confirmPassword
        };
      } else {
        registrationData = {
          user_type: "tow_operator",
          company_name: operatorData.companyName,
          owner_name: operatorData.ownerName,
          email: operatorData.email,
          mobile: operatorData.mobile,
          business_address: operatorData.businessAddress,
          license_number: operatorData.licenseNumber,
          password: operatorData.password,
          confirm_password: operatorData.confirmPassword
        };
      }

      console.log("Registration data:", registrationData);

      const response = await api.post('/api/auth/register', registrationData);

      console.log("Registration response:", response.data);

      if (response.data.success) {
        Alert.alert(
          "Registration Successful",
          `Welcome ${userType === 'vehicle_owner' ? 'Vehicle Owner' : 'Tow Operator'}!`,
          [
            {
              text: "Continue",
              onPress: () => navigation.replace("Home")
            }
          ]
        );
      } else {
        Alert.alert("Registration Failed", response.data.message || "Please try again.");
      }
    } catch (error) {
      console.error("Registration Error:", error.message);
      Alert.alert(
        "Registration Failed",
        error.response?.data?.message || error.message || "An error occurred. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Simple form updates
  const updateOwnerData = (field, value) => {
    console.log(`Updating owner ${field}: ${value}`);
    setOwnerData(prev => ({ ...prev, [field]: value }));
  };

  const updateOperatorData = (field, value) => {
    console.log(`Updating operator ${field}: ${value}`);
    setOperatorData(prev => ({ ...prev, [field]: value }));
  };

  // Render Functions
  const renderStepIndicator = () => (
    <View style={styles.stepContainer}>
      <View style={styles.stepRow}>
        <View style={[styles.stepCircle, currentStep === 1 && styles.activeStep]}>
          <Text style={[styles.stepNumber, currentStep === 1 && styles.activeStepText]}>1</Text>
        </View>
        <View style={[styles.stepLine, currentStep >= 2 && styles.activeLine]} />
        <View style={[styles.stepCircle, currentStep === 2 && styles.activeStep]}>
          <Text style={[styles.stepNumber, currentStep === 2 && styles.activeStepText]}>2</Text>
        </View>
      </View>
      <View style={styles.stepLabels}>
        <Text style={[styles.stepLabel, currentStep === 1 && styles.activeStepLabel]}>
          {userType === 'vehicle_owner' ? 'Personal Info' : 'Company Info'}
        </Text>
        <Text style={[styles.stepLabel, currentStep === 2 && styles.activeStepLabel]}>
          {userType === 'vehicle_owner' ? 'Vehicle Info' : 'Business Info'}
        </Text>
      </View>
    </View>
  );

  const renderOwnerStep1 = () => (
    <Animated.View style={[styles.formSection, { transform: [{ translateX: slideAnim }] }]}>
      <Text style={styles.formTitle}>Personal Information</Text>

      <Text style={styles.fieldLabel}>Full Name <Text style={styles.asterisk}>*</Text></Text>
      <TextInput
        placeholder="John Doe"
        style={styles.input}
        value={ownerData.fullName}
        onChangeText={(text) => updateOwnerData('fullName', text)}
      />

      <Text style={styles.fieldLabel}>Email <Text style={styles.asterisk}>*</Text></Text>
      <TextInput
        placeholder="john@example.com"
        keyboardType="email-address"
        autoCapitalize="none"
        style={styles.input}
        value={ownerData.email}
        onChangeText={(text) => updateOwnerData('email', text)}
      />

      <Text style={styles.fieldLabel}>Mobile Number <Text style={styles.asterisk}>*</Text></Text>
      <TextInput
        placeholder="9876543210"
        keyboardType="phone-pad"
        maxLength={10}
        style={styles.input}
        value={ownerData.mobile}
        onChangeText={(text) => updateOwnerData('mobile', text)}
      />

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.secondaryButton} onPress={handleBack} disabled={loading}>
          <Text style={styles.secondaryButtonText}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.primaryButton, loading && styles.disabledButton]}
          onPress={handleNext}
          disabled={loading}
        >
          {loading ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.primaryButtonText}>Next</Text>}
        </TouchableOpacity>
      </View>
    </Animated.View>
  );

  const renderOwnerStep2 = () => (
    <Animated.View style={[styles.formSection, { transform: [{ translateX: slideAnim }] }]}>
      <Text style={styles.formTitle}>Vehicle Information</Text>

      <Text style={styles.fieldLabel}>Vehicle Number <Text style={styles.asterisk}>*</Text></Text>
      <TextInput
        placeholder="MH12AB1234"
        autoCapitalize="characters"
        style={styles.input}
        value={ownerData.vehicleNumber}
        onChangeText={(text) => updateOwnerData('vehicleNumber', text)}
      />

      <Text style={styles.fieldLabel}>Vehicle Type <Text style={styles.asterisk}>*</Text></Text>
      <TouchableOpacity
        style={styles.dropdownInput}
        onPress={() => setShowVehicleTypeModal(true)}
        disabled={loadingData}
      >
        <Text style={ownerData.vehicleType ? styles.dropdownText : styles.dropdownPlaceholder}>
          {ownerData.vehicleType || "Select Vehicle Type *"}
        </Text>
        <Text style={styles.dropdownArrow}>▼</Text>
      </TouchableOpacity>

      <Text style={styles.fieldLabel}>Vehicle Brand <Text style={styles.asterisk}>*</Text></Text>
      <TouchableOpacity
        style={[styles.dropdownInput, !ownerData.vehicleType && styles.dropdownDisabled]}
        onPress={() => ownerData.vehicleType && !loadingData && setShowBrandModal(true)}
        disabled={!ownerData.vehicleType || loadingData}
      >
        {loadingData ? (
          <Text style={styles.dropdownPlaceholder}>Loading brands...</Text>
        ) : (
          <Text style={ownerData.vehicleBrand ? styles.dropdownText : styles.dropdownPlaceholder}>
            {ownerData.vehicleBrand || (ownerData.vehicleType ? "Select Brand *" : "Select Vehicle Type First")}
          </Text>
        )}
        <Text style={styles.dropdownArrow}>▼</Text>
      </TouchableOpacity>

      <Text style={styles.fieldLabel}>Vehicle Model <Text style={styles.asterisk}>*</Text></Text>
      <TouchableOpacity
        style={[styles.dropdownInput, !ownerData.vehicleBrand && styles.dropdownDisabled]}
        onPress={() => ownerData.vehicleBrand && !loadingData && setShowModelModal(true)}
        disabled={!ownerData.vehicleBrand || loadingData}
      >
        {loadingData ? (
          <Text style={styles.dropdownPlaceholder}>Loading models...</Text>
        ) : (
          <Text style={ownerData.vehicleModel ? styles.dropdownText : styles.dropdownPlaceholder}>
            {ownerData.vehicleModel || (ownerData.vehicleBrand ? "Select Model *" : "Select Brand First")}
          </Text>
        )}
        <Text style={styles.dropdownArrow}>▼</Text>
      </TouchableOpacity>

      <Text style={styles.fieldLabel}>Password <Text style={styles.asterisk}>*</Text></Text>
      <TextInput
        placeholder="••••••••"
        secureTextEntry
        style={styles.input}
        value={ownerData.password}
        onChangeText={(text) => updateOwnerData('password', text)}
      />

      <Text style={styles.fieldLabel}>Confirm Password <Text style={styles.asterisk}>*</Text></Text>
      <TextInput
        placeholder="••••••••"
        secureTextEntry
        style={styles.input}
        value={ownerData.confirmPassword}
        onChangeText={(text) => updateOwnerData('confirmPassword', text)}
      />

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.secondaryButton} onPress={handleBack} disabled={loading}>
          <Text style={styles.secondaryButtonText}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.primaryButton, loading && styles.disabledButton]}
          onPress={handleNext}
          disabled={loading}
        >
          {loading ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.primaryButtonText}>Register</Text>}
        </TouchableOpacity>
      </View>
    </Animated.View>
  );

  const renderOperatorStep1 = () => (
    <Animated.View style={[styles.formSection, { transform: [{ translateX: slideAnim }] }]}>
      <Text style={styles.formTitle}>Company Information</Text>

      <TextInput
        placeholder="Company/Business Name *"
        style={styles.input}
        value={operatorData.companyName}
        onChangeText={(text) => updateOperatorData('companyName', text)}
      />

      <TextInput
        placeholder="Owner/Manager Name *"
        style={styles.input}
        value={operatorData.ownerName}
        onChangeText={(text) => updateOperatorData('ownerName', text)}
      />

      <TextInput
        placeholder="Email Address *"
        keyboardType="email-address"
        autoCapitalize="none"
        style={styles.input}
        value={operatorData.email}
        onChangeText={(text) => updateOperatorData('email', text)}
      />

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.secondaryButton} onPress={handleBack} disabled={loading}>
          <Text style={styles.secondaryButtonText}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.primaryButton, loading && styles.disabledButton]}
          onPress={handleNext}
          disabled={loading}
        >
          {loading ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.primaryButtonText}>Next</Text>}
        </TouchableOpacity>
      </View>
    </Animated.View>
  );

  const renderOperatorStep2 = () => (
    <Animated.View style={[styles.formSection, { transform: [{ translateX: slideAnim }] }]}>
      <Text style={styles.formTitle}>Business Details</Text>

      <TextInput
        placeholder="Mobile Number *"
        keyboardType="phone-pad"
        maxLength={10}
        style={styles.input}
        value={operatorData.mobile}
        onChangeText={(text) => updateOperatorData('mobile', text)}
      />

      <TextInput
        placeholder="Business Address *"
        style={[styles.input, styles.textArea]}
        multiline
        numberOfLines={3}
        value={operatorData.businessAddress}
        onChangeText={(text) => updateOperatorData('businessAddress', text)}
      />

      <TextInput
        placeholder="Business License Number *"
        style={styles.input}
        value={operatorData.licenseNumber}
        onChangeText={(text) => updateOperatorData('licenseNumber', text)}
      />

      <TextInput
        placeholder="Password *"
        secureTextEntry
        style={styles.input}
        value={operatorData.password}
        onChangeText={(text) => updateOperatorData('password', text)}
      />

      <TextInput
        placeholder="Confirm Password *"
        secureTextEntry
        style={styles.input}
        value={operatorData.confirmPassword}
        onChangeText={(text) => updateOperatorData('confirmPassword', text)}
      />

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.secondaryButton} onPress={handleBack} disabled={loading}>
          <Text style={styles.secondaryButtonText}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.primaryButton, loading && styles.disabledButton]}
          onPress={handleNext}
          disabled={loading}
        >
          {loading ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.primaryButtonText}>Register Business</Text>}
        </TouchableOpacity>
      </View>
    </Animated.View>
  );

  // Custom Modal Component - FIXED to handle objects
  const CustomModal = ({ visible, title, items, onSelect, onClose, loading }) => {
    if (!visible) return null;

    return (
      <Modal
        transparent={true}
        visible={visible}
        animationType="slide"
        onRequestClose={onClose}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{title}</Text>
              <TouchableOpacity onPress={onClose}>
                <Text style={styles.modalClose}>✕</Text>
              </TouchableOpacity>
            </View>

            {loading ? (
              <View style={styles.modalLoading}>
                <ActivityIndicator size="large" color="#1976D2" />
                <Text style={styles.modalLoadingText}>Loading data from server...</Text>
              </View>
            ) : (
              <ScrollView style={styles.modalScroll}>
                {items && items.length > 0 ? (
                  items.map((item, index) => {
                    // Handle if item is an object with a "key" property
                    const displayText = typeof item === 'object' && item !== null ?
                      (item.key || item.name || item.title || JSON.stringify(item)) :
                      String(item);

                    return (
                      <TouchableOpacity
                        key={index}
                        style={styles.modalItem}
                        onPress={() => {
                          console.log(`Selected: ${displayText}`);
                          // Pass the original item if it's an object with data
                          onSelect(item);
                        }}
                      >
                        <Text style={styles.modalItemText}>{displayText}</Text>
                      </TouchableOpacity>
                    );
                  })
                ) : (
                  <View style={styles.modalEmpty}>
                    <Text style={styles.modalEmptyText}>No data available</Text>
                    <Text style={styles.modalDebugText}>No data returned from server</Text>
                  </View>
                )}
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>TowWatch</Text>
        <Text style={styles.subtitle}>Parking Violation Management</Text>

        <View style={[styles.apiStatus, apiStatus.connected === true ? styles.apiConnected : apiStatus.connected === false ? styles.apiDisconnected : styles.apiChecking]}>
          <Text style={styles.apiStatusText}>
            {apiStatus.connected === true ? '✓ API Connected' :
              apiStatus.connected === false ? '✗ API Disconnected' :
                'Connecting...'}
          </Text>
        </View>
      </View>

      {!userType ? (
        <View style={styles.selectionContainer}>
          <Text style={styles.sectionTitle}>Register as a...</Text>

          <View style={styles.cardContainer}>
            <TouchableOpacity
              style={[styles.typeCard, styles.ownerCard]}
              onPress={() => selectUserType('vehicle_owner')}
              activeOpacity={0.8}
            >
              <View style={styles.cardIconContainer}>
                <View style={[styles.cardIcon, { backgroundColor: '#E3F2FD' }]}>
                  <Text style={[styles.cardIconText, { color: '#1976D2' }]}>🚗</Text>
                </View>
              </View>
              <Text style={styles.cardTitle}>Vehicle Owner</Text>
              <Text style={styles.cardDescription}>
                Register to manage your vehicles and track parking violations
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.typeCard, styles.operatorCard]}
              onPress={() => selectUserType('tow_operator')}
              activeOpacity={0.8}
            >
              <View style={styles.cardIconContainer}>
                <View style={[styles.cardIcon, { backgroundColor: '#FFF3E0' }]}>
                  <Text style={[styles.cardIconText, { color: '#F57C00' }]}>🚚</Text>
                </View>
              </View>
              <Text style={styles.cardTitle}>Tow Operator</Text>
              <Text style={styles.cardDescription}>
                Register your towing business to manage illegal parking removal
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <View style={styles.formContainer}>
          <TouchableOpacity style={styles.backButton} onPress={handleBack}>
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>

          {renderStepIndicator()}

          <View style={styles.formContent}>
            {userType === 'vehicle_owner' ? (
              currentStep === 1 ? renderOwnerStep1() : renderOwnerStep2()
            ) : (
              currentStep === 1 ? renderOperatorStep1() : renderOperatorStep2()
            )}
          </View>
        </View>
      )}

      {/* Modals */}
      <CustomModal
        visible={showVehicleTypeModal}
        title="Select Vehicle Type"
        items={vehicleData.vehicleTypes}
        onSelect={handleVehicleTypeSelect}
        onClose={() => setShowVehicleTypeModal(false)}
        loading={false}
      />

      <CustomModal
        visible={showBrandModal}
        title={`Select ${ownerData.vehicleType} Brand`}
        items={vehicleData.brands}
        onSelect={handleBrandSelect}
        onClose={() => setShowBrandModal(false)}
        loading={loadingData}
      />

      <CustomModal
        visible={showModelModal}
        title={`Select ${ownerData.vehicleBrand} Model`}
        items={vehicleData.models}
        onSelect={(model) => {
          console.log(`Selected model: ${model}`);
          updateOwnerData('vehicleModel', model);
          setShowModelModal(false);
        }}
        onClose={() => setShowModelModal(false)}
        loading={loadingData}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  header: {
    alignItems: "center",
    marginTop: 40,
    marginBottom: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: "800",
    color: "#2D3436",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: "#636E72",
    fontWeight: "500",
    marginBottom: 10,
  },
  apiStatus: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    marginTop: 5,
  },
  apiConnected: {
    backgroundColor: "#E8F5E9",
  },
  apiDisconnected: {
    backgroundColor: "#FFEBEE",
  },
  apiChecking: {
    backgroundColor: "#FFF3E0",
  },
  apiStatusText: {
    fontSize: 12,
    fontWeight: "500",
  },
  selectionContainer: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#2D3436",
    marginBottom: 24,
    textAlign: "center",
  },
  cardContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  typeCard: {
    width: "48%",
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
    borderWidth: 2,
  },
  ownerCard: { borderColor: "#E3F2FD" },
  operatorCard: { borderColor: "#FFF3E0" },
  cardIconContainer: { marginBottom: 16 },
  cardIcon: {
    width: 80, height: 80, borderRadius: 40,
    justifyContent: "center", alignItems: "center",
  },
  cardIconText: { fontSize: 36 },
  cardTitle: {
    fontSize: 20, fontWeight: "700", color: "#2D3436",
    marginBottom: 8, textAlign: "center",
  },
  cardDescription: {
    fontSize: 14, color: "#636E72",
    textAlign: "center", lineHeight: 20,
  },
  formContainer: { width: "100%" },
  backButton: { alignSelf: "flex-start", marginBottom: 20 },
  backButtonText: { fontSize: 16, color: "#1976D2", fontWeight: "600" },
  stepContainer: { alignItems: "center", marginBottom: 30 },
  stepRow: { flexDirection: "row", alignItems: "center", marginBottom: 8 },
  stepCircle: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: "#F0F0F0", justifyContent: "center", alignItems: "center",
  },
  activeStep: { backgroundColor: "#1976D2" },
  stepNumber: { fontSize: 16, fontWeight: "600", color: "#888" },
  activeStepText: { color: "#FFFFFF" },
  stepLine: { width: 80, height: 2, backgroundColor: "#F0F0F0" },
  activeLine: { backgroundColor: "#1976D2" },
  stepLabels: { flexDirection: "row", width: 200, justifyContent: "space-between" },
  stepLabel: { fontSize: 12, color: "#888", width: 100, textAlign: "center" },
  activeStepLabel: { color: "#1976D2", fontWeight: "600" },
  formContent: { flex: 1, overflow: 'hidden' },
  formSection: {
    backgroundColor: "#FFFFFF", borderRadius: 20, padding: 24,
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05, shadowRadius: 8, elevation: 3, width: '100%',
  },
  formTitle: { fontSize: 20, fontWeight: "700", color: "#2D3436", marginBottom: 24 },
  asterisk: { color: 'red' },
  fieldLabel: { fontSize: 14, fontWeight: "600", color: "#2D3436", marginBottom: 8, marginTop: 4 },
  input: {
    backgroundColor: "#F8F9FA", borderRadius: 12, padding: 16, fontSize: 16,
    marginBottom: 16, borderWidth: 1, borderColor: "#E9ECEF",
  },
  dropdownInput: {
    backgroundColor: "#F8F9FA", borderRadius: 12, padding: 16, fontSize: 16,
    marginBottom: 16, borderWidth: 1, borderColor: "#E9ECEF",
    flexDirection: "row", justifyContent: "space-between", alignItems: "center",
  },
  dropdownDisabled: { backgroundColor: "#F0F0F0", borderColor: "#DDD" },
  dropdownText: { fontSize: 16, color: "#2D3436" },
  dropdownPlaceholder: { fontSize: 16, color: "#999" },
  dropdownArrow: { fontSize: 12, color: "#666" },
  textArea: { minHeight: 80, textAlignVertical: "top" },
  buttonRow: { flexDirection: "row", justifyContent: "space-between", marginTop: 8 },
  secondaryButton: {
    flex: 1, backgroundColor: "#F8F9FA", padding: 16, borderRadius: 12,
    alignItems: "center", marginRight: 8, borderWidth: 1, borderColor: "#E9ECEF",
  },
  secondaryButtonText: { fontSize: 16, fontWeight: "600", color: "#636E72" },
  primaryButton: { flex: 1, backgroundColor: "#1976D2", padding: 16, borderRadius: 12, alignItems: "center", marginLeft: 8 },
  disabledButton: { backgroundColor: "#B0BEC5" },
  primaryButtonText: { fontSize: 16, fontWeight: "600", color: "#FFFFFF" },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    width: "90%",
    maxHeight: "70%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2D3436",
  },
  modalClose: {
    fontSize: 20,
    color: "#666",
    padding: 5,
  },
  modalScroll: {
    maxHeight: 300,
  },
  modalLoading: {
    padding: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  modalLoadingText: {
    marginTop: 10,
    fontSize: 16,
    color: "#666",
  },
  modalEmpty: {
    padding: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  modalEmptyText: {
    fontSize: 16,
    color: "#999",
    marginBottom: 5,
  },
  modalDebugText: {
    fontSize: 12,
    color: "#CCC",
    fontStyle: 'italic',
  },
  modalItem: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  modalItemText: {
    fontSize: 16,
    color: "#2D3436",
  },
});