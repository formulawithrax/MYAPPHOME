import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

const { width } = Dimensions.get('window');
const isWeb = Platform.OS === 'web';
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Sophisticated color palette
const colors = {
  primary: '#0A1A2B',      // Deep navy
  secondary: '#1E2F3F',     // Slate navy
  accent: '#C6A56B',        // Warm gold
  surface: '#FFFFFF',
  text: '#1E2F3F',
  textLight: '#FFFFFF',
  textMuted: '#8A9BB0',
  border: '#E5E9F0',
  inputBg: '#F8FAFC',
  error: '#B83B3B',
  success: '#2E6B4E',
  warning: '#E6A23C',
};

// Validation functions
const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validatePassword = (password) => {
  return {
    length: password.length >= 8,
    hasNumber: /\d/.test(password),
    hasUpperCase: /[A-Z]/.test(password),
    hasLowerCase: /[a-z]/.test(password),
  };
};

// Components
const InputField = ({ icon, placeholder, secureTextEntry, value, onChangeText, keyboardType, error, onBlur }) => {
  const [isFocused, setIsFocused] = useState(false);
  
  return (
    <View>
      <View style={[
        styles.inputWrapper, 
        isFocused && styles.inputWrapperFocused,
        error && styles.inputWrapperError
      ]}>
        <Ionicons name={icon} size={20} color={error ? colors.error : (isFocused ? colors.accent : colors.textMuted)} style={styles.inputIcon} />
        <TextInput
          placeholder={placeholder}
          placeholderTextColor={colors.textMuted}
          style={styles.input}
          secureTextEntry={secureTextEntry}
          value={value}
          onChangeText={onChangeText}
          keyboardType={keyboardType}
          selectionColor={colors.accent}
          onFocus={() => setIsFocused(true)}
          onBlur={() => {
            setIsFocused(false);
            if (onBlur) onBlur();
          }}
        />
      </View>
      {error ? <Text style={styles.fieldErrorText}>{error}</Text> : null}
    </View>
  );
};

const Button = ({ title, onPress, loading, outline, disabled }) => (
  <TouchableOpacity 
    onPress={onPress} 
    disabled={loading || disabled} 
    activeOpacity={0.7}
    style={[
      styles.button, 
      outline && styles.buttonOutline,
      disabled && styles.buttonDisabled
    ]}
  >
    {loading ? (
      <ActivityIndicator color={outline ? colors.primary : colors.textLight} />
    ) : (
      <Text style={[
        styles.buttonText, 
        outline && styles.buttonTextOutline,
        disabled && styles.buttonTextDisabled
      ]}>
        {title}
      </Text>
    )}
  </TouchableOpacity>
);

const Card = ({ children, style }) => (
  <View style={[styles.card, style]}>
    {children}
  </View>
);

// Password Strength Indicator
const PasswordStrength = ({ password }) => {
  const checks = validatePassword(password);
  const strength = Object.values(checks).filter(Boolean).length;
  
  let strengthText = '';
  let strengthColor = colors.error;
  
  if (password.length === 0) {
    return null;
  } else if (strength <= 2) {
    strengthText = 'Weak';
    strengthColor = colors.error;
  } else if (strength === 3) {
    strengthText = 'Medium';
    strengthColor = colors.warning;
  } else {
    strengthText = 'Strong';
    strengthColor = colors.success;
  }

  return (
    <View style={styles.strengthContainer}>
      <View style={styles.strengthBarContainer}>
        {[1, 2, 3, 4].map((i) => (
          <View
            key={i}
            style={[
              styles.strengthBar,
              {
                backgroundColor: i <= strength ? strengthColor : colors.border,
              },
            ]}
          />
        ))}
      </View>
      <Text style={[styles.strengthText, { color: strengthColor }]}>
        {strengthText}
      </Text>
    </View>
  );
};

// Password Requirements
const PasswordRequirements = ({ password }) => {
  const checks = validatePassword(password);
  
  return (
    <View style={styles.requirementsContainer}>
      <Text style={styles.requirementsTitle}>Password must contain:</Text>
      <View style={styles.requirementItem}>
        <Ionicons 
          name={checks.length ? "checkmark-circle" : "close-circle"} 
          size={16} 
          color={checks.length ? colors.success : colors.error} 
        />
        <Text style={[styles.requirementText, checks.length && styles.requirementMet]}>
          At least 8 characters
        </Text>
      </View>
      <View style={styles.requirementItem}>
        <Ionicons 
          name={checks.hasNumber ? "checkmark-circle" : "close-circle"} 
          size={16} 
          color={checks.hasNumber ? colors.success : colors.error} 
        />
        <Text style={[styles.requirementText, checks.hasNumber && styles.requirementMet]}>
          At least one number
        </Text>
      </View>
      <View style={styles.requirementItem}>
        <Ionicons 
          name={checks.hasUpperCase ? "checkmark-circle" : "close-circle"} 
          size={16} 
          color={checks.hasUpperCase ? colors.success : colors.error} 
        />
        <Text style={[styles.requirementText, checks.hasUpperCase && styles.requirementMet]}>
          At least one uppercase letter
        </Text>
      </View>
      <View style={styles.requirementItem}>
        <Ionicons 
          name={checks.hasLowerCase ? "checkmark-circle" : "close-circle"} 
          size={16} 
          color={checks.hasLowerCase ? colors.success : colors.error} 
        />
        <Text style={[styles.requirementText, checks.hasLowerCase && styles.requirementMet]}>
          At least one lowercase letter
        </Text>
      </View>
    </View>
  );
};

// Splash Screen
function SplashScreen({ navigation }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace("Login");
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: colors.primary }]}>
      <StatusBar barStyle="light-content" />
      <View style={styles.splashContent}>
        <View style={styles.splashIcon}>
          <Ionicons name="home" size={isWeb ? 80 : 60} color={colors.accent} />
        </View>
        <Text style={styles.splashTitle}>SMART HOME</Text>
        <Text style={styles.splashSubtitle}>PFE 2026</Text>
      </View>
    </View>
  );
}

// Login Screen
function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = () => {
    if (!validateForm()) return;
    
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigation.replace("MainApp");
    }, 1500);
  };

  const content = (
    <ScrollView contentContainerStyle={styles.scrollContent}>
      <View style={styles.header}>
        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.subtitle}>Sign in to your account</Text>
      </View>

      <Card>
        <InputField
          icon="mail-outline"
          placeholder="Email"
          value={email}
          onChangeText={(text) => {
            setEmail(text);
            if (errors.email) setErrors({ ...errors, email: null });
          }}
          keyboardType="email-address"
          error={errors.email}
        />

        <View style={styles.passwordContainer}>
          <InputField
            icon="lock-closed-outline"
            placeholder="Password"
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              if (errors.password) setErrors({ ...errors, password: null });
            }}
            error={errors.password}
          />
          <TouchableOpacity 
            style={styles.eyeIcon}
            onPress={() => setShowPassword(!showPassword)}
          >
            <Ionicons 
              name={showPassword ? "eye-off-outline" : "eye-outline"} 
              size={20} 
              color={colors.textMuted} 
            />
          </TouchableOpacity>
        </View>

        <TouchableOpacity 
          style={styles.forgotLink}
          onPress={() => navigation.navigate("Forgot")}
        >
          <Text style={styles.linkText}>Forgot Password?</Text>
        </TouchableOpacity>

        <Button title="Sign In" onPress={handleLogin} loading={loading} />

        <View style={styles.divider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>or</Text>
          <View style={styles.dividerLine} />
        </View>

        <Button 
          title="Continue with Google" 
          onPress={() => Alert.alert('Info', 'Google sign in coming soon!')}
          outline
        />

        <View style={styles.footer}>
          <Text style={styles.footerText}>New user? </Text>
          <TouchableOpacity onPress={() => navigation.navigate("Register")}>
            <Text style={styles.footerLink}>Create Account</Text>
          </TouchableOpacity>
        </View>
      </Card>
    </ScrollView>
  );

  if (isWeb) {
    return (
      <View style={[styles.container, { backgroundColor: '#FFFFFF' }]}>
        <StatusBar barStyle="dark-content" />
        <View style={styles.webContainer}>
          <View style={styles.webContent}>{content}</View>
        </View>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <KeyboardAvoidingView 
        style={{ flex: 1 }} 
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        {content}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// Register Screen
function RegisterScreen({ navigation }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!name) {
      newErrors.name = 'Name is required';
    } else if (name.length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }
    
    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    const passwordChecks = validatePassword(password);
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (!passwordChecks.length) {
      newErrors.password = 'Password must be at least 8 characters';
    } else if (!passwordChecks.hasNumber) {
      newErrors.password = 'Password must contain at least one number';
    } else if (!passwordChecks.hasUpperCase) {
      newErrors.password = 'Password must contain at least one uppercase letter';
    } else if (!passwordChecks.hasLowerCase) {
      newErrors.password = 'Password must contain at least one lowercase letter';
    }
    
    if (!confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (confirmPassword !== password) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = () => {
    if (!validateForm()) return;
    
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigation.replace("MainApp");
    }, 1500);
  };

  const content = (
    <ScrollView contentContainerStyle={styles.scrollContent}>
      <View style={styles.header}>
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>Register to get started</Text>
      </View>

      <Card>
        <InputField
          icon="person-outline"
          placeholder="Full Name"
          value={name}
          onChangeText={(text) => {
            setName(text);
            if (errors.name) setErrors({ ...errors, name: null });
          }}
          onBlur={() => setTouched({ ...touched, name: true })}
          error={touched.name && errors.name}
        />

        <InputField
          icon="mail-outline"
          placeholder="Email"
          value={email}
          onChangeText={(text) => {
            setEmail(text);
            if (errors.email) setErrors({ ...errors, email: null });
          }}
          onBlur={() => setTouched({ ...touched, email: true })}
          keyboardType="email-address"
          error={touched.email && errors.email}
        />

        <View style={styles.passwordContainer}>
          <InputField
            icon="lock-closed-outline"
            placeholder="Password"
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              if (errors.password) setErrors({ ...errors, password: null });
            }}
            onBlur={() => setTouched({ ...touched, password: true })}
            error={touched.password && errors.password}
          />
          <TouchableOpacity 
            style={styles.eyeIcon}
            onPress={() => setShowPassword(!showPassword)}
          >
            <Ionicons 
              name={showPassword ? "eye-off-outline" : "eye-outline"} 
              size={20} 
              color={colors.textMuted} 
            />
          </TouchableOpacity>
        </View>

        {password.length > 0 && (
          <>
            <PasswordStrength password={password} />
            <PasswordRequirements password={password} />
          </>
        )}

        <View style={styles.passwordContainer}>
          <InputField
            icon="lock-closed-outline"
            placeholder="Confirm Password"
            secureTextEntry={!showPassword}
            value={confirmPassword}
            onChangeText={(text) => {
              setConfirmPassword(text);
              if (errors.confirmPassword) setErrors({ ...errors, confirmPassword: null });
            }}
            onBlur={() => setTouched({ ...touched, confirmPassword: true })}
            error={touched.confirmPassword && errors.confirmPassword}
          />
        </View>

        <Button title="Register" onPress={handleRegister} loading={loading} />

        <View style={styles.footer}>
          <Text style={styles.footerText}>Already have an account? </Text>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.footerLink}>Sign In</Text>
          </TouchableOpacity>
        </View>
      </Card>
    </ScrollView>
  );

  if (isWeb) {
    return (
      <View style={[styles.container, { backgroundColor: '#FFFFFF' }]}>
        <StatusBar barStyle="dark-content" />
        <View style={styles.webContainer}>
          <View style={styles.webContent}>{content}</View>
        </View>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <KeyboardAvoidingView 
        style={{ flex: 1 }} 
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        {content}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// Forgot Password Screen
function ForgotPasswordScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSendLink = () => {
    if (!email) {
      setError("Email is required");
      return;
    }
    if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }
    
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1500);
  };

  const content = (
    <ScrollView contentContainerStyle={styles.scrollContent}>
      <TouchableOpacity 
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="arrow-back" size={24} color={colors.primary} />
      </TouchableOpacity>

      <View style={styles.header}>
        <View style={styles.iconCircle}>
          <Ionicons name="lock-closed" size={32} color={colors.accent} />
        </View>
        <Text style={styles.title}>Reset Password</Text>
        <Text style={styles.subtitle}>Enter your email to receive reset instructions</Text>
      </View>

      {!sent ? (
        <Card>
          <InputField
            icon="mail-outline"
            placeholder="Email"
            value={email}
            onChangeText={(text) => {
              setEmail(text);
              setError("");
            }}
            keyboardType="email-address"
            error={error}
          />
          <Button title="Send Reset Link" onPress={handleSendLink} loading={loading} />
        </Card>
      ) : (
        <View style={styles.sentContainer}>
          <Ionicons name="checkmark-circle" size={60} color={colors.success} />
          <Text style={styles.sentTitle}>Check Your Email</Text>
          <Text style={styles.sentText}>We've sent reset instructions to {email}</Text>
          <Button title="Back to Login" onPress={() => navigation.navigate("Login")} />
        </View>
      )}
    </ScrollView>
  );

  if (isWeb) {
    return (
      <View style={[styles.container, { backgroundColor: '#FFFFFF' }]}>
        <StatusBar barStyle="dark-content" />
        <View style={styles.webContainer}>
          <View style={styles.webContent}>{content}</View>
        </View>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      {content}
    </SafeAreaView>
  );
}

// ==================== MAIN APP TABS ====================

// Enhanced Home Screen
function HomeScreen({ navigation }) {
  const [userName] = useState("Ahmed");
  const [selectedPeriod, setSelectedPeriod] = useState('day');
  const [weather, setWeather] = useState({
    temp: 28,
    condition: 'Sunny',
    icon: 'sunny',
    humidity: 65,
    forecast: [
      { day: 'Mon', temp: 28, icon: 'sunny' },
      { day: 'Tue', temp: 27, icon: 'partly-sunny' },
      { day: 'Wed', temp: 26, icon: 'cloudy' },
      { day: 'Thu', temp: 25, icon: 'rainy' },
      { day: 'Fri', temp: 26, icon: 'partly-sunny' },
    ]
  });

  const [energyData, setEnergyData] = useState({
    current: 3.2,
    daily: [2.1, 2.8, 3.2, 2.9, 3.5, 4.1, 3.8],
    cost: 0.42,
    peak: '18:00 - 21:00',
    comparison: -15,
  });

  const [activeScenes, setActiveScenes] = useState([
    { id: 1, name: 'Morning', icon: 'sunny', active: false, devices: 4 },
    { id: 2, name: 'Away', icon: 'car', active: true, devices: 8 },
    { id: 3, name: 'Movie', icon: 'film', active: false, devices: 3 },
    { id: 4, name: 'Sleep', icon: 'moon', active: false, devices: 2 },
  ]);

  const [quickDevices, setQuickDevices] = useState([
    { id: 1, name: 'Living Light', icon: 'bulb', status: true, room: 'Living Room' },
    { id: 2, name: 'Bedroom AC', icon: 'snow', status: true, room: 'Master Bedroom' },
    { id: 3, name: 'TV', icon: 'tv', status: false, room: 'Living Room' },
  ]);

  const [insights, setInsights] = useState([
    { id: 1, type: 'tip', title: 'Peak hours soon', message: 'Your AC is running at peak rate', saving: '0.8 kWh' },
    { id: 2, type: 'alert', title: 'Light left on', message: 'Kitchen light has been on for 2h', action: 'Turn off' },
    { id: 3, type: 'achievement', title: 'Saving streak!', message: '5 days under target', badge: '🔥' },
  ]);

  const recommendations = [
    { id: 1, title: 'Lower thermostat in bedroom', saving: '0.8 kWh', icon: 'thermometer-outline' },
    { id: 2, title: 'Turn off bedroom lights', saving: '0.3 kWh', icon: 'bulb-outline' },
    { id: 3, title: 'Adjust AC in living room', saving: '1.2 kWh', icon: 'snow-outline' },
  ];

  const toggleQuickDevice = (id) => {
    setQuickDevices(devices => 
      devices.map(d => d.id === id ? { ...d, status: !d.status } : d)
    );
  };

  const activateScene = (id) => {
    setActiveScenes(scenes =>
      scenes.map(s => ({ ...s, active: s.id === id ? !s.active : false }))
    );
    Alert.alert('Scene Activated', 'Scene will run on all devices');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        
        {/* Header with Weather */}
        <View style={styles.welcomeHeader}>
          <View>
            <Text style={styles.welcomeGreeting}>Good evening,</Text>
            <Text style={styles.welcomeName}>{userName} 👋</Text>
          </View>
          <TouchableOpacity 
            style={styles.weatherWidget}
            onPress={() => navigation.navigate('Weather')}
          >
            <Ionicons name={weather.icon} size={28} color={colors.accent} />
            <View style={{ marginLeft: 8 }}>
              <Text style={styles.weatherTemp}>{weather.temp}°C</Text>
              <Text style={styles.weatherCondition}>{weather.condition}</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Live Energy Card */}
        <LinearGradient
          colors={[colors.primary, colors.secondary]}
          style={styles.energyCard}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.energyHeader}>
            <Text style={styles.energyTitle}>Live Energy Usage</Text>
            <View style={styles.energyBadge}>
              <Ionicons name="flash" size={16} color="#FFD700" />
              <Text style={styles.energyBadgeText}>{energyData.current} kWh</Text>
            </View>
          </View>

          {/* Mini Chart */}
          <View style={styles.chartContainer}>
            {energyData.daily.slice(-7).map((value, index) => (
              <View key={index} style={styles.chartBar}>
                <View style={[styles.chartFill, { height: `${(value / 5) * 100}%` }]} />
              </View>
            ))}
          </View>

          <View style={styles.energyFooter}>
            <View style={styles.energyStat}>
              <Text style={styles.energyStatLabel}>Today's Cost</Text>
              <Text style={styles.energyStatValue}>${energyData.cost}</Text>
            </View>
            <View style={styles.energyDivider} />
            <View style={styles.energyStat}>
              <Text style={styles.energyStatLabel}>Peak Hours</Text>
              <Text style={styles.energyStatValue}>{energyData.peak}</Text>
            </View>
            <View style={styles.energyDivider} />
            <View style={[styles.energyStat, { borderRightWidth: 0 }]}>
              <Text style={styles.energyStatLabel}>vs Yesterday</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Ionicons 
                  name={energyData.comparison < 0 ? 'trending-down' : 'trending-up'} 
                  size={16} 
                  color={energyData.comparison < 0 ? '#4ADE80' : '#F87171'} 
                />
                <Text style={[styles.energyStatValue, { marginLeft: 4 }]}>
                  {Math.abs(energyData.comparison)}%
                </Text>
              </View>
            </View>
          </View>

          {/* Period Selector */}
          <View style={styles.periodSelector}>
            {['day', 'week', 'month'].map((period) => (
              <TouchableOpacity
                key={period}
                style={[styles.periodButton, selectedPeriod === period && styles.periodButtonActive]}
                onPress={() => setSelectedPeriod(period)}
              >
                <Text style={[styles.periodText, selectedPeriod === period && styles.periodTextActive]}>
                  {period.charAt(0).toUpperCase() + period.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </LinearGradient>

        {/* Smart Scenes */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Smart Scenes</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Scenes')}>
            <Text style={styles.sectionLink}>Edit</Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scenesScroll}>
          {activeScenes.map((scene) => (
            <TouchableOpacity
              key={scene.id}
              style={[styles.sceneCard, scene.active && styles.sceneCardActive]}
              onPress={() => activateScene(scene.id)}
            >
              <View style={[styles.sceneIcon, scene.active && styles.sceneIconActive]}>
                <Ionicons 
                  name={scene.icon} 
                  size={24} 
                  color={scene.active ? '#FFFFFF' : colors.accent} 
                />
              </View>
              <Text style={[styles.sceneName, scene.active && styles.sceneNameActive]}>
                {scene.name}
              </Text>
              <Text style={styles.sceneDevices}>{scene.devices} devices</Text>
            </TouchableOpacity>
          ))}
          <TouchableOpacity style={styles.addSceneCard}>
            <Ionicons name="add-circle-outline" size={32} color={colors.accent} />
            <Text style={styles.addSceneText}>New Scene</Text>
          </TouchableOpacity>
        </ScrollView>

        {/* Quick Controls */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Quick Controls</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Devices')}>
            <Text style={styles.sectionLink}>View All</Text>
          </TouchableOpacity>
        </View>

        {quickDevices.map((device) => (
          <View key={device.id} style={styles.quickDeviceCard}>
            <View style={styles.quickDeviceLeft}>
              <View style={[styles.quickDeviceIcon, device.status && styles.quickDeviceIconActive]}>
                <Ionicons 
                  name={device.icon} 
                  size={20} 
                  color={device.status ? '#FFFFFF' : colors.accent} 
                />
              </View>
              <View>
                <Text style={styles.quickDeviceName}>{device.name}</Text>
                <Text style={styles.quickDeviceRoom}>{device.room}</Text>
              </View>
            </View>
            <Switch
              value={device.status}
              onValueChange={() => toggleQuickDevice(device.id)}
              trackColor={{ false: colors.border, true: colors.accent }}
            />
          </View>
        ))}

        {/* Smart Recommendations */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Smart Recommendations</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Recommendations')}>
            <Text style={styles.sectionLink}>View All</Text>
          </TouchableOpacity>
        </View>

        {recommendations.map((rec) => (
          <View key={rec.id} style={styles.recCard}>
            <View style={styles.recLeft}>
              <View style={styles.recIcon}>
                <Ionicons name={rec.icon} size={24} color={colors.accent} />
              </View>
              <View style={styles.recInfo}>
                <Text style={styles.recTitle}>{rec.title}</Text>
                <Text style={styles.recSaving}>Save {rec.saving}</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.recAccept}>
              <Ionicons name="checkmark" size={20} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        ))}

        {/* Live Insights */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Live Insights</Text>
          <TouchableOpacity>
            <Text style={styles.sectionLink}>View All</Text>
          </TouchableOpacity>
        </View>

        {insights.map((insight) => (
          <TouchableOpacity key={insight.id} style={styles.insightCard}>
            <View style={styles.insightLeft}>
              <View style={[
                styles.insightIcon,
                insight.type === 'tip' && { backgroundColor: 'rgba(198, 165, 107, 0.1)' },
                insight.type === 'alert' && { backgroundColor: 'rgba(184, 59, 59, 0.1)' },
                insight.type === 'achievement' && { backgroundColor: 'rgba(46, 107, 78, 0.1)' },
              ]}>
                <Ionicons 
                  name={insight.type === 'tip' ? 'bulb' : insight.type === 'alert' ? 'alert' : 'trophy'} 
                  size={20} 
                  color={
                    insight.type === 'tip' ? colors.accent :
                    insight.type === 'alert' ? colors.error :
                    colors.success
                  } 
                />
              </View>
              <View style={styles.insightContent}>
                <Text style={styles.insightTitle}>{insight.title}</Text>
                <Text style={styles.insightMessage}>{insight.message}</Text>
                {insight.saving && (
                  <Text style={styles.insightSaving}>Save {insight.saving}</Text>
                )}
              </View>
            </View>
            {insight.action && (
              <TouchableOpacity style={styles.insightAction}>
                <Text style={styles.insightActionText}>{insight.action}</Text>
              </TouchableOpacity>
            )}
            {insight.badge && (
              <View style={styles.insightBadge}>
                <Text style={styles.insightBadgeText}>{insight.badge}</Text>
              </View>
            )}
          </TouchableOpacity>
        ))}

        {/* Rooms Summary */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Your Rooms</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Rooms')}>
            <Text style={styles.sectionLink}>Manage</Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.roomsScroll}>
          {[
            { id: 1, name: 'Master Bedroom', icon: 'bed', temp: 21, devices: 4, active: 2 },
            { id: 2, name: 'Guest Bedroom', icon: 'bed', temp: 19, devices: 3, active: 1 },
            { id: 3, name: 'Living Room', icon: 'tv', temp: 22, devices: 6, active: 3 },
            { id: 4, name: 'Kitchen', icon: 'restaurant', temp: 20, devices: 5, active: 2 },
          ].map((room) => (
            <TouchableOpacity 
              key={room.id} 
              style={styles.roomSummaryCard}
              onPress={() => navigation.navigate('RoomDetails', { room })}
            >
              <View style={styles.roomSummaryIcon}>
                <Ionicons name={room.icon} size={24} color={colors.accent} />
              </View>
              <Text style={styles.roomSummaryName}>{room.name}</Text>
              <View style={styles.roomSummaryTemp}>
                <Ionicons name="thermometer-outline" size={12} color={colors.textMuted} />
                <Text style={styles.roomSummaryTempText}>{room.temp}°C</Text>
              </View>
              <View style={styles.roomSummaryDevices}>
                <Ionicons name="hardware-chip-outline" size={12} color={colors.textMuted} />
                <Text style={styles.roomSummaryDevicesText}>{room.active}/{room.devices}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Upcoming Schedule */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Upcoming Schedule</Text>
          <TouchableOpacity>
            <Text style={styles.sectionLink}>Add</Text>
          </TouchableOpacity>
        </View>

        <Card style={styles.scheduleCard}>
          <View style={styles.scheduleItem}>
            <View style={styles.scheduleTime}>
              <Text style={styles.scheduleTimeHour}>07:00</Text>
              <Text style={styles.scheduleTimeAmPm}>AM</Text>
            </View>
            <View style={styles.scheduleInfo}>
              <Text style={styles.scheduleTitle}>Morning Routine</Text>
              <Text style={styles.scheduleDevices}>Lights, Curtains, Coffee</Text>
            </View>
            <View style={styles.scheduleBadge}>
              <Ionicons name="sunny" size={16} color={colors.accent} />
            </View>
          </View>

          <View style={styles.scheduleItem}>
            <View style={styles.scheduleTime}>
              <Text style={styles.scheduleTimeHour}>18:30</Text>
              <Text style={styles.scheduleTimeAmPm}>PM</Text>
            </View>
            <View style={styles.scheduleInfo}>
              <Text style={styles.scheduleTitle}>Away Mode</Text>
              <Text style={styles.scheduleDevices}>Turn off all lights, AC eco</Text>
            </View>
            <View style={styles.scheduleBadge}>
              <Ionicons name="car" size={16} color={colors.accent} />
            </View>
          </View>

          <View style={styles.scheduleItem}>
            <View style={styles.scheduleTime}>
              <Text style={styles.scheduleTimeHour}>22:00</Text>
              <Text style={styles.scheduleTimeAmPm}>PM</Text>
            </View>
            <View style={styles.scheduleInfo}>
              <Text style={styles.scheduleTitle}>Sleep Mode</Text>
              <Text style={styles.scheduleDevices}>Lock doors, Night light</Text>
            </View>
            <View style={styles.scheduleBadge}>
              <Ionicons name="moon" size={16} color={colors.accent} />
            </View>
          </View>
        </Card>

        {/* Weekly Report Preview */}
        <TouchableOpacity style={styles.reportCard}>
          <View style={styles.reportLeft}>
            <View style={styles.reportIcon}>
              <Ionicons name="document-text" size={24} color={colors.accent} />
            </View>
            <View>
              <Text style={styles.reportTitle}>Weekly Energy Report</Text>
              <Text style={styles.reportSubtitle}>15% less than last week</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={24} color={colors.textMuted} />
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

// Rooms Screen
function RoomsScreen({ navigation }) {
  const [rooms, setRooms] = useState([
    { id: 1, name: 'Master Bedroom', icon: 'bed-outline', deviceCount: 4, temp: 21 },
    { id: 2, name: 'Guest Bedroom', icon: 'bed-outline', deviceCount: 3, temp: 19 },
    { id: 3, name: 'Living Room', icon: 'tv-outline', deviceCount: 6, temp: 22 },
    { id: 4, name: 'Kitchen', icon: 'restaurant-outline', deviceCount: 5, temp: 20 },
  ]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Your Rooms</Text>
        <TouchableOpacity onPress={() => navigation.navigate("AddRoom")}>
          <Ionicons name="add-circle-outline" size={28} color={colors.accent} />
        </TouchableOpacity>
      </View>
      <ScrollView style={styles.container}>
        {rooms.map((room) => (
          <TouchableOpacity 
            key={room.id} 
            style={styles.roomCard}
            onPress={() => navigation.navigate("RoomDetails", { room })}
          >
            <View style={styles.roomCardLeft}>
              <View style={styles.roomCardIcon}>
                <Ionicons name={room.icon} size={24} color={colors.accent} />
              </View>
              <View>
                <Text style={styles.roomCardName}>{room.name}</Text>
                <Text style={styles.roomCardDevices}>{room.deviceCount} devices • {room.temp}°C</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={24} color={colors.textMuted} />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

// Room Details Screen
function RoomDetailsScreen({ route, navigation }) {
  const { room } = route.params;
  const [devices, setDevices] = useState([
    { id: 1, name: 'Ceiling Light', type: 'light', status: true, power: 45 },
    { id: 2, name: 'Air Conditioner', type: 'ac', status: false, power: 1200 },
    { id: 3, name: 'Smart TV', type: 'tv', status: true, power: 80 },
    { id: 4, name: 'Temperature Sensor', type: 'sensor', status: true, power: 5 },
  ]);

  const toggleDevice = (id) => {
    setDevices(devices.map(d => d.id === id ? { ...d, status: !d.status } : d));
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{room.name}</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.container}>
        <Card style={styles.roomStats}>
          <View style={styles.statRow}>
            <View style={styles.statItem}>
              <Ionicons name="thermometer-outline" size={24} color={colors.accent} />
              <Text style={styles.statValue}>{room.temp}°C</Text>
              <Text style={styles.statLabel}>Temperature</Text>
            </View>
            <View style={styles.statItem}>
              <Ionicons name="flash-outline" size={24} color={colors.accent} />
              <Text style={styles.statValue}>1.2 kWh</Text>
              <Text style={styles.statLabel}>Today's Usage</Text>
            </View>
            <View style={styles.statItem}>
              <Ionicons name="hardware-chip-outline" size={24} color={colors.accent} />
              <Text style={styles.statValue}>{devices.length}</Text>
              <Text style={styles.statLabel}>Devices</Text>
            </View>
          </View>
        </Card>

        <Text style={styles.sectionTitle}>Devices</Text>
        {devices.map((device) => (
          <View key={device.id} style={styles.deviceCard}>
            <View style={styles.deviceInfo}>
              <Ionicons 
                name={device.type === 'light' ? 'bulb-outline' : device.type === 'ac' ? 'snow-outline' : 'tv-outline'} 
                size={24} 
                color={device.status ? colors.accent : colors.textMuted} 
              />
              <View style={{ marginLeft: 12 }}>
                <Text style={styles.deviceName}>{device.name}</Text>
                <Text style={styles.devicePower}>{device.power} W</Text>
              </View>
            </View>
            <Switch
              value={device.status}
              onValueChange={() => toggleDevice(device.id)}
              trackColor={{ false: colors.border, true: colors.accent }}
            />
          </View>
        ))}

        <TouchableOpacity style={styles.addDeviceButton}>
          <Ionicons name="add-circle-outline" size={24} color={colors.accent} />
          <Text style={styles.addDeviceText}>Add New Device</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

// Add Room Screen
function AddRoomScreen({ navigation }) {
  const [roomName, setRoomName] = useState("");
  const [roomType, setRoomType] = useState("bedroom");
  
  const roomTypes = [
    { id: 'bedroom', name: 'Bedroom', icon: 'bed-outline' },
    { id: 'living', name: 'Living Room', icon: 'tv-outline' },
    { id: 'kitchen', name: 'Kitchen', icon: 'restaurant-outline' },
    { id: 'bathroom', name: 'Bathroom', icon: 'water-outline' },
    { id: 'office', name: 'Office', icon: 'desktop-outline' },
  ];

  const handleAddRoom = () => {
    if (!roomName) {
      Alert.alert("Error", "Please enter a room name");
      return;
    }
    Alert.alert("Success", "Room added successfully!");
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add New Room</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.container}>
        <Card>
          <Text style={styles.label}>Room Name</Text>
          <InputField
            icon="home-outline"
            placeholder="e.g., Master Bedroom"
            value={roomName}
            onChangeText={setRoomName}
          />

          <Text style={[styles.label, { marginTop: 20 }]}>Room Type</Text>
          <View style={styles.roomTypeGrid}>
            {roomTypes.map((type) => (
              <TouchableOpacity
                key={type.id}
                style={[styles.roomTypeCard, roomType === type.id && styles.roomTypeSelected]}
                onPress={() => setRoomType(type.id)}
              >
                <Ionicons 
                  name={type.icon} 
                  size={24} 
                  color={roomType === type.id ? colors.accent : colors.textMuted} 
                />
                <Text style={[styles.roomTypeText, roomType === type.id && styles.roomTypeTextSelected]}>
                  {type.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Button title="Add Room" onPress={handleAddRoom} />
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

// Devices Screen
function DevicesScreen({ navigation }) {
  const [devices, setDevices] = useState([
    { id: 1, name: 'Master Bedroom Light', type: 'light', status: true, room: 'Master Bedroom' },
    { id: 2, name: 'Guest Bedroom Light', type: 'light', status: false, room: 'Guest Bedroom' },
    { id: 3, name: 'Living Room AC', type: 'ac', status: true, room: 'Living Room' },
    { id: 4, name: 'Kitchen Fridge', type: 'appliance', status: true, room: 'Kitchen' },
    { id: 5, name: 'Living Room TV', type: 'tv', status: false, room: 'Living Room' },
  ]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>All Devices</Text>
        <TouchableOpacity>
          <Ionicons name="add-circle-outline" size={28} color={colors.accent} />
        </TouchableOpacity>
      </View>
      <ScrollView style={styles.container}>
        {devices.map((device) => (
          <View key={device.id} style={styles.deviceCard}>
            <View style={styles.deviceInfo}>
              <Ionicons 
                name={device.type === 'light' ? 'bulb-outline' : device.type === 'ac' ? 'snow-outline' : 'tv-outline'} 
                size={24} 
                color={device.status ? colors.accent : colors.textMuted} 
              />
              <View style={{ marginLeft: 12 }}>
                <Text style={styles.deviceName}>{device.name}</Text>
                <Text style={styles.deviceRoom}>{device.room}</Text>
              </View>
            </View>
            <Switch
              value={device.status}
              onValueChange={() => {}}
              trackColor={{ false: colors.border, true: colors.accent }}
            />
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

// Preferences Screen
function PreferencesScreen() {
  const [preferences, setPreferences] = useState({
    temperature: 21,
    ecoMode: true,
    motionDetection: true,
    autoLights: false,
    nightMode: true,
    notifications: true,
  });

  const togglePreference = (key) => {
    setPreferences({ ...preferences, [key]: !preferences[key] });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Your Preferences</Text>
      </View>
      <ScrollView style={styles.container}>
        <Card>
          <Text style={styles.preferenceSection}>Temperature Settings</Text>
          <View style={styles.preferenceRow}>
            <Text style={styles.preferenceLabel}>Preferred Temperature</Text>
            <View style={styles.tempControl}>
              <TouchableOpacity 
                style={styles.tempButton}
                onPress={() => setPreferences({ ...preferences, temperature: Math.max(16, preferences.temperature - 1) })}
              >
                <Ionicons name="remove" size={20} color={colors.primary} />
              </TouchableOpacity>
              <Text style={styles.tempValue}>{preferences.temperature}°C</Text>
              <TouchableOpacity 
                style={styles.tempButton}
                onPress={() => setPreferences({ ...preferences, temperature: Math.min(30, preferences.temperature + 1) })}
              >
                <Ionicons name="add" size={20} color={colors.primary} />
              </TouchableOpacity>
            </View>
          </View>

          <Text style={[styles.preferenceSection, { marginTop: 20 }]}>Energy Saving</Text>
          <View style={styles.preferenceRow}>
            <Text style={styles.preferenceLabel}>Eco Mode</Text>
            <Switch
              value={preferences.ecoMode}
              onValueChange={() => togglePreference('ecoMode')}
              trackColor={{ false: colors.border, true: colors.accent }}
            />
          </View>
          <View style={styles.preferenceRow}>
            <Text style={styles.preferenceLabel}>Motion Detection</Text>
            <Switch
              value={preferences.motionDetection}
              onValueChange={() => togglePreference('motionDetection')}
              trackColor={{ false: colors.border, true: colors.accent }}
            />
          </View>
          <View style={styles.preferenceRow}>
            <Text style={styles.preferenceLabel}>Automatic Lights</Text>
            <Switch
              value={preferences.autoLights}
              onValueChange={() => togglePreference('autoLights')}
              trackColor={{ false: colors.border, true: colors.accent }}
            />
          </View>

          <Text style={[styles.preferenceSection, { marginTop: 20 }]}>Comfort</Text>
          <View style={styles.preferenceRow}>
            <Text style={styles.preferenceLabel}>Night Mode</Text>
            <Switch
              value={preferences.nightMode}
              onValueChange={() => togglePreference('nightMode')}
              trackColor={{ false: colors.border, true: colors.accent }}
            />
          </View>
          <View style={styles.preferenceRow}>
            <Text style={styles.preferenceLabel}>Notifications</Text>
            <Switch
              value={preferences.notifications}
              onValueChange={() => togglePreference('notifications')}
              trackColor={{ false: colors.border, true: colors.accent }}
            />
          </View>
        </Card>

        <Button 
          title="Save Preferences" 
          onPress={() => Alert.alert("Success", "Preferences saved!")} 
          style={{ marginTop: 20 }}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

// Profile Screen
function ProfileScreen({ navigation }) {
  const [user] = useState({
    name: "Ahmed Ben Ahmed",
    email: "ahmed@example.com",
    memberSince: "January 2026",
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
      </View>
      <ScrollView style={styles.container}>
        <View style={styles.profileHeader}>
          <View style={styles.profileImage}>
            <Ionicons name="person" size={60} color={colors.accent} />
          </View>
          <Text style={styles.profileName}>{user.name}</Text>
          <Text style={styles.profileEmail}>{user.email}</Text>
          <Text style={styles.profileMember}>Member since {user.memberSince}</Text>
        </View>

        <Card>
          <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate("Preferences")}>
            <Ionicons name="options-outline" size={24} color={colors.accent} />
            <Text style={styles.menuText}>My Preferences</Text>
            <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <Ionicons name="notifications-outline" size={24} color={colors.accent} />
            <Text style={styles.menuText}>Notifications</Text>
            <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <Ionicons name="color-palette-outline" size={24} color={colors.accent} />
            <Text style={styles.menuText}>Theme</Text>
            <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
          </TouchableOpacity>
        </Card>

        <Card style={{ marginTop: 20 }}>
          <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate("About")}>
            <Ionicons name="information-circle-outline" size={24} color={colors.accent} />
            <Text style={styles.menuText}>About Us</Text>
            <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <Ionicons name="help-circle-outline" size={24} color={colors.accent} />
            <Text style={styles.menuText}>Help & Support</Text>
            <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.menuItem, styles.logoutItem]} 
            onPress={() => {
              Alert.alert(
                "Log Out",
                "Are you sure you want to log out?",
                [
                  { text: "Cancel", style: "cancel" },
                  { text: "Log Out", onPress: () => navigation.replace("Login") }
                ]
              );
            }}
          >
            <Ionicons name="log-out-outline" size={24} color={colors.error} />
            <Text style={[styles.menuText, { color: colors.error }]}>Log Out</Text>
          </TouchableOpacity>
        </Card>

        <Text style={styles.version}>Version 1.0.0 - PFE 2026</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

// About Screen
function AboutScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>About Us</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.container}>
        <Card>
          <View style={styles.aboutLogo}>
            <Ionicons name="home" size={60} color={colors.accent} />
          </View>
          <Text style={styles.aboutTitle}>Smart Home PFE 2026</Text>
          <Text style={styles.aboutSubtitle}>Energy Recommendation System</Text>
          
          <Text style={styles.aboutText}>
            This project is developed as part of our PFE (Projet de Fin d'Études) at USTHB.
          </Text>

          <Text style={styles.aboutSection}>Team Members:</Text>
          <Text style={styles.aboutText}>• Allache Wafia Nadine</Text>
          <Text style={styles.aboutText}>• Hamouti Naila</Text>
          <Text style={styles.aboutText}>• Ouaghed Tasnim</Text>
          <Text style={styles.aboutText}>• Lounis Selsabila Chaima</Text>
          <Text style={styles.aboutText}>• Sayeb lina</Text>

          <Text style={styles.aboutSection}>Supervised by:</Text>
          <Text style={styles.aboutText}>Dr. Youcef ZAFOUNE</Text>
          <Text style={styles.aboutText}>Mr. Youcef GUENFAF</Text>

          <Text style={styles.aboutSection}>Technologies:</Text>
          <Text style={styles.aboutText}>• React Native / Expo</Text>
          <Text style={styles.aboutText}>• Home Assistant Simulation</Text>
          <Text style={styles.aboutText}>• Q-Learning / DQN</Text>
          <Text style={styles.aboutText}>• MQTT Protocol</Text>
        </Card>

        <Text style={styles.copyright}>© 2026 - All rights reserved</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

// Main Tab Navigator
function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Home') iconName = focused ? 'home' : 'home-outline';
          else if (route.name === 'Rooms') iconName = focused ? 'grid' : 'grid-outline';
          else if (route.name === 'Devices') iconName = focused ? 'hardware-chip' : 'hardware-chip-outline';
          else if (route.name === 'Preferences') iconName = focused ? 'options' : 'options-outline';
          else if (route.name === 'Profile') iconName = focused ? 'person' : 'person-outline';
          return <Ionicons name={iconName} size={22} color={color} />;
        },
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.textMuted,
        headerShown: false,
        tabBarStyle: {
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Rooms" component={RoomsScreen} />
      <Tab.Screen name="Devices" component={DevicesScreen} />
      <Tab.Screen name="Preferences" component={PreferencesScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

// Main App Stack
function MainAppStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={MainTabNavigator} />
      <Stack.Screen name="RoomDetails" component={RoomDetailsScreen} />
      <Stack.Screen name="AddRoom" component={AddRoomScreen} />
      <Stack.Screen name="About" component={AboutScreen} />
      <Stack.Screen name="Settings" component={ProfileScreen} />
      <Stack.Screen name="Preferences" component={PreferencesScreen} />
    </Stack.Navigator>
  );
}

// Main App
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="Forgot" component={ForgotPasswordScreen} />
        <Stack.Screen name="MainApp" component={MainAppStack} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  webContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  webContent: {
    width: Math.min(450, width * 0.9),
    maxWidth: 450,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: isWeb ? 24 : 24,
    paddingVertical: isWeb ? 32 : 40,
  },
  // Splash
  splashContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  splashIcon: {
    width: isWeb ? 120 : 100,
    height: isWeb ? 120 : 100,
    borderRadius: isWeb ? 60 : 50,
    backgroundColor: 'rgba(198, 165, 107, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  splashTitle: {
    fontSize: isWeb ? 36 : 28,
    fontWeight: '300',
    color: colors.textLight,
    letterSpacing: 4,
    marginBottom: 8,
  },
  splashSubtitle: {
    fontSize: isWeb ? 14 : 12,
    color: 'rgba(255,255,255,0.6)',
    letterSpacing: 2,
  },
  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.primary,
  },
  title: {
    fontSize: isWeb ? 28 : 26,
    fontWeight: '300',
    color: colors.primary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: isWeb ? 15 : 14,
    color: colors.textMuted,
  },
  // Card
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  // Input
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.inputBg,
    borderRadius: 12,
    marginBottom: 4,
    paddingHorizontal: 16,
    height: isWeb ? 48 : 52,
    borderWidth: 1,
    borderColor: colors.border,
    width: '100%',
  },
  inputWrapperFocused: {
    borderColor: colors.accent,
    borderWidth: 2,
  },
  inputWrapperError: {
    borderColor: colors.error,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: isWeb ? 14 : 15,
    color: colors.primary,
  },
  fieldErrorText: {
    color: colors.error,
    fontSize: 12,
    marginTop: 4,
    marginBottom: 8,
    marginLeft: 4,
  },
  passwordContainer: {
    position: 'relative',
    width: '100%',
  },
  eyeIcon: {
    position: 'absolute',
    right: 16,
    top: isWeb ? 14 : 18,
  },
  // Password strength
  strengthContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    marginTop: 4,
  },
  strengthBarContainer: {
    flex: 1,
    flexDirection: 'row',
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
    marginRight: 8,
  },
  strengthBar: {
    flex: 1,
    height: '100%',
    marginHorizontal: 1,
  },
  strengthText: {
    fontSize: 12,
    fontWeight: '500',
    width: 50,
  },
  requirementsContainer: {
    backgroundColor: colors.inputBg,
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  requirementsTitle: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.primary,
    marginBottom: 8,
  },
  requirementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  requirementText: {
    fontSize: 12,
    color: colors.textMuted,
    marginLeft: 8,
  },
  requirementMet: {
    color: colors.success,
    textDecorationLine: 'line-through',
  },
  // Links
  forgotLink: {
    alignSelf: 'flex-end',
    marginBottom: 24,
  },
  linkText: {
    color: colors.accent,
    fontSize: isWeb ? 14 : 13,
    fontWeight: '500',
  },
  // Button
  button: {
    height: isWeb ? 48 : 52,
    backgroundColor: colors.primary,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    width: '100%',
  },
  buttonOutline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.border,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: colors.textLight,
    fontSize: isWeb ? 15 : 15,
    fontWeight: '500',
  },
  buttonTextOutline: {
    color: colors.primary,
  },
  buttonTextDisabled: {
    color: colors.textMuted,
  },
  // Divider
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
    width: '100%',
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  dividerText: {
    marginHorizontal: 12,
    color: colors.textMuted,
    fontSize: isWeb ? 14 : 13,
  },
  // Footer
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  footerText: {
    color: colors.textMuted,
    fontSize: isWeb ? 15 : 14,
  },
  footerLink: {
    color: colors.accent,
    fontSize: isWeb ? 15 : 14,
    fontWeight: '500',
  },
  // Back button
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.inputBg,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  iconCircle: {
    width: isWeb ? 80 : 70,
    height: isWeb ? 80 : 70,
    borderRadius: isWeb ? 40 : 35,
    backgroundColor: 'rgba(198, 165, 107, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  // Sent state
  sentContainer: {
    alignItems: 'center',
    padding: 20,
  },
  sentTitle: {
    fontSize: isWeb ? 22 : 20,
    fontWeight: '500',
    color: colors.primary,
    marginTop: 16,
    marginBottom: 8,
  },
  sentText: {
    fontSize: isWeb ? 15 : 14,
    color: colors.textMuted,
    textAlign: 'center',
    marginBottom: 24,
  },
  // Home Screen Styles
  welcomeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 24,
  },
  welcomeGreeting: {
    fontSize: 16,
    color: colors.textMuted,
  },
  welcomeName: {
    fontSize: 28,
    fontWeight: '600',
    color: colors.primary,
  },
  weatherWidget: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.inputBg,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
  },
  weatherTemp: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primary,
  },
  weatherCondition: {
    fontSize: 12,
    color: colors.textMuted,
  },
  energyCard: {
    borderRadius: 24,
    padding: 20,
    marginBottom: 24,
  },
  energyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  energyTitle: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
  },
  energyBadge: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    alignItems: 'center',
  },
  energyBadgeText: {
    color: '#FFD700',
    fontSize: 12,
    marginLeft: 4,
  },
  chartContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 60,
    marginVertical: 16,
    gap: 4,
  },
  chartBar: {
    flex: 1,
    height: '100%',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  chartFill: {
    width: '100%',
    backgroundColor: colors.accent,
    borderRadius: 4,
    position: 'absolute',
    bottom: 0,
  },
  energyFooter: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
    paddingTop: 16,
  },
  energyStat: {
    flex: 1,
    alignItems: 'center',
    borderRightWidth: 1,
    borderRightColor: 'rgba(255,255,255,0.1)',
  },
  energyStatLabel: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.5)',
    marginBottom: 4,
  },
  energyStatValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  energyDivider: {
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  periodSelector: {
    flexDirection: 'row',
    marginTop: 16,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 20,
    padding: 4,
  },
  periodButton: {
    flex: 1,
    paddingVertical: 6,
    alignItems: 'center',
    borderRadius: 16,
  },
  periodButtonActive: {
    backgroundColor: colors.accent,
  },
  periodText: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.6)',
  },
  periodTextActive: {
    color: '#FFFFFF',
    fontWeight: '500',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.primary,
  },
  sectionLink: {
    color: colors.accent,
    fontSize: 14,
  },
  scenesScroll: {
    marginBottom: 24,
  },
  sceneCard: {
    alignItems: 'center',
    marginRight: 12,
    padding: 12,
    backgroundColor: colors.inputBg,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    minWidth: 80,
  },
  sceneCardActive: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  sceneIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(198, 165, 107, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  sceneIconActive: {
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  sceneName: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.primary,
    marginBottom: 2,
  },
  sceneNameActive: {
    color: '#FFFFFF',
  },
  sceneDevices: {
    fontSize: 10,
    color: colors.textMuted,
  },
  addSceneCard: {
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    padding: 12,
    backgroundColor: colors.inputBg,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: 'dashed',
    minWidth: 80,
  },
  addSceneText: {
    fontSize: 10,
    color: colors.accent,
    marginTop: 4,
  },
  quickDeviceCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.inputBg,
    borderRadius: 16,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  quickDeviceLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quickDeviceIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  quickDeviceIconActive: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  quickDeviceName: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.primary,
    marginBottom: 2,
  },
  quickDeviceRoom: {
    fontSize: 11,
    color: colors.textMuted,
  },
  recCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.inputBg,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  recLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  recIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(198, 165, 107, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  recInfo: {
    flex: 1,
  },
  recTitle: {
    fontSize: 15,
    fontWeight: '500',
    color: colors.primary,
    marginBottom: 4,
  },
  recSaving: {
    fontSize: 12,
    color: colors.success,
  },
  recAccept: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.success,
    justifyContent: 'center',
    alignItems: 'center',
  },
  insightCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.inputBg,
    borderRadius: 16,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  insightLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  insightIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  insightContent: {
    flex: 1,
  },
  insightTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.primary,
    marginBottom: 2,
  },
  insightMessage: {
    fontSize: 12,
    color: colors.textMuted,
  },
  insightSaving: {
    fontSize: 11,
    color: colors.success,
    marginTop: 2,
  },
  insightAction: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: colors.accent,
    borderRadius: 12,
  },
  insightActionText: {
    fontSize: 11,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  insightBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.inputBg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  insightBadgeText: {
    fontSize: 16,
  },
  roomsScroll: {
    marginBottom: 24,
  },
  roomSummaryCard: {
    backgroundColor: colors.inputBg,
    borderRadius: 16,
    padding: 12,
    marginRight: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    minWidth: 100,
  },
  roomSummaryIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  roomSummaryName: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.primary,
    marginBottom: 4,
  },
  roomSummaryTemp: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  roomSummaryTempText: {
    fontSize: 11,
    color: colors.textMuted,
    marginLeft: 2,
  },
  roomSummaryDevices: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  roomSummaryDevicesText: {
    fontSize: 10,
    color: colors.accent,
    marginLeft: 2,
  },
  scheduleCard: {
    marginBottom: 24,
  },
  scheduleItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  scheduleTime: {
    width: 60,
    alignItems: 'center',
  },
  scheduleTimeHour: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primary,
  },
  scheduleTimeAmPm: {
    fontSize: 10,
    color: colors.textMuted,
  },
  scheduleInfo: {
    flex: 1,
    marginLeft: 12,
  },
  scheduleTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.primary,
    marginBottom: 2,
  },
  scheduleDevices: {
    fontSize: 11,
    color: colors.textMuted,
  },
  scheduleBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(198, 165, 107, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  reportCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.inputBg,
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: colors.border,
  },
  reportLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  reportIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(198, 165, 107, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  reportTitle: {
    fontSize: 15,
    fontWeight: '500',
    color: colors.primary,
    marginBottom: 2,
  },
  reportSubtitle: {
    fontSize: 12,
    color: colors.success,
  },
  // Rooms Screen
  roomCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.inputBg,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  roomCardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  roomCardIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  roomCardName: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.primary,
    marginBottom: 4,
  },
  roomCardDevices: {
    fontSize: 12,
    color: colors.textMuted,
  },
  // Room Details
  roomStats: {
    marginBottom: 20,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.primary,
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textMuted,
  },
  deviceCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.inputBg,
    borderRadius: 16,
    padding: 16,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  deviceInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  deviceName: {
    fontSize: 15,
    fontWeight: '500',
    color: colors.primary,
    marginBottom: 2,
  },
  devicePower: {
    fontSize: 12,
    color: colors.textMuted,
  },
  deviceRoom: {
    fontSize: 12,
    color: colors.textMuted,
  },
  addDeviceButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.inputBg,
    borderRadius: 16,
    padding: 16,
    marginTop: 8,
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: 'dashed',
  },
  addDeviceText: {
    marginLeft: 8,
    fontSize: 15,
    color: colors.accent,
    fontWeight: '500',
  },
  // Add Room
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.primary,
    marginBottom: 8,
  },
  roomTypeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  roomTypeCard: {
    width: '30%',
    backgroundColor: colors.inputBg,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    marginBottom: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  roomTypeSelected: {
    borderColor: colors.accent,
    backgroundColor: 'rgba(198, 165, 107, 0.05)',
  },
  roomTypeText: {
    marginTop: 8,
    fontSize: 12,
    color: colors.textMuted,
  },
  roomTypeTextSelected: {
    color: colors.accent,
  },
  // Preferences
  preferenceSection: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primary,
    marginBottom: 16,
  },
  preferenceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  preferenceLabel: {
    fontSize: 15,
    color: colors.primary,
  },
  tempControl: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tempButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.inputBg,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  tempValue: {
    marginHorizontal: 16,
    fontSize: 16,
    fontWeight: '500',
    color: colors.primary,
  },
  // Profile
  profileHeader: {
    alignItems: 'center',
    marginVertical: 24,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(198, 165, 107, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 2,
    borderColor: colors.accent,
  },
  profileName: {
    fontSize: 24,
    fontWeight: '600',
    color: colors.primary,
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    color: colors.textMuted,
    marginBottom: 2,
  },
  profileMember: {
    fontSize: 12,
    color: colors.accent,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  menuText: {
    flex: 1,
    marginLeft: 12,
    fontSize: 15,
    color: colors.primary,
  },
  logoutItem: {
    borderBottomWidth: 0,
  },
  version: {
    textAlign: 'center',
    fontSize: 12,
    color: colors.textMuted,
    marginVertical: 20,
  },
  // About
  aboutLogo: {
    alignItems: 'center',
    marginVertical: 20,
  },
  aboutTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: colors.primary,
    textAlign: 'center',
    marginBottom: 4,
  },
  aboutSubtitle: {
    fontSize: 14,
    color: colors.accent,
    textAlign: 'center',
    marginBottom: 20,
  },
  aboutSection: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primary,
    marginTop: 16,
    marginBottom: 8,
  },
  aboutText: {
    fontSize: 14,
    color: colors.text,
    lineHeight: 22,
    marginBottom: 4,
  },
  copyright: {
    textAlign: 'center',
    fontSize: 12,
    color: colors.textMuted,
    marginVertical: 20,
  },
});