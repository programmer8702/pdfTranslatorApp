import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, TextInput, Animated } from 'react-native';

import AuthTabs from "../components/AuthTabs";
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";

type Props = NativeStackScreenProps<RootStackParamList, 'Auth'>;




type TabType = "login" | "register";

const AuthScreen: React.FC<Props> = ({ navigation }) => {

  const [isSigningIn, setIsSigningIn] = useState(false);
  const [isCreatingAccount, setIsCreatingAccount] = useState(false);
   const handlePress = () => {
    setIsSigningIn(true);

    // Simulate API call
    setTimeout(() => {
      setIsSigningIn(false);
      alert("Signed in!");
      navigation.replace("App");
    }, 2000);
  };
  const handleCreateAccountPress = () => {
    setIsCreatingAccount(true);
    // Simulate API call
    setTimeout(() => {
      setIsCreatingAccount(false);
      alert("Account created!");
      navigation.replace("App");
    }, 2000);
  };
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current; // start 50px below
  const [selectedTab, setSelectedTab] = useState<TabType>("login");
  useEffect(() => {
    fadeAnim.setValue(0);
    slideAnim.setValue(30);

    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, [selectedTab]);
  return (
    <View style={styles.container}>
      <View style={{ justifyContent: 'center', alignItems: 'center', marginBottom: 60, marginTop: 80 }}>
        <Image source={require('../../assets/icon-for-splash.png')} style={styles.logo} />
        <Text style={styles.title}>LingoPDF</Text>
        <Text style={styles.subtext}>Translate your documents instantly with AI precision</Text>
      </View>

      <AuthTabs
        onChange={setSelectedTab}
      />
      {selectedTab === "login" && (
        <Animated.View style={{ opacity: fadeAnim, transform: [{ translateX: slideAnim }], width: '100%', marginTop: 20 }}>
          <View style={{ width: '100%', marginTop: 10 }}>
            <Text style={styles.label}>Email</Text>
            <View style={styles.inputContainer}>
              <Ionicons name="mail-outline" size={20} color="#888" style={styles.icon} />
              <TextInput
                style={styles.inputWithIcon}
                placeholder="hello@example.com"
                keyboardType="email-address"
              />
            </View>
            <Text style={[styles.label, { marginTop: 20 }]}>Password</Text>
            <View style={styles.inputContainer}>
              <Ionicons name="lock-closed-outline" size={20} color="#888" style={styles.icon} />
              <TextInput
                style={styles.inputWithIcon}
                placeholder="Enter password"
                secureTextEntry={true}
              />
            </View>            
            <TouchableOpacity style={[styles.button,isSigningIn ? styles.buttonSigningIn : styles.buttonDefault]} onPress={handlePress} disabled={isSigningIn}>
              <Text style={{ color: '#fff', fontWeight: '600', fontSize: 16 }}> {isSigningIn ? "Signing in..." : "Sign In"}</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      )}
      {selectedTab === "register" && (
        <Animated.View style={{ opacity: fadeAnim, transform: [{ translateX: slideAnim }], width: '100%', marginTop: 20 }}>
          <View style={{ width: '100%', marginTop: 10 }}>
            <Text style={styles.label}>Email</Text>
            <TextInput style={styles.input} keyboardType='email-address' placeholder='hello@example.com'></TextInput>
            <Text style={[styles.label, { marginTop: 20 }]}>Password</Text>
            <TextInput style={styles.input} secureTextEntry={true} placeholder='Create a password'></TextInput>
            <TouchableOpacity style={[styles.button, isCreatingAccount ? styles.buttonSigningIn : styles.buttonDefault]} onPress={handleCreateAccountPress} disabled={isCreatingAccount}>
              <Text style={{ color: '#fff', fontWeight: '600', fontSize: 16 }}> {isCreatingAccount ? "Creating account..." : "Create Account"}</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      )}
      <View style={{ marginTop:20 }}>
        <Text style={{ color: '#979797ff', fontSize: 14,textAlign: 'center' }}>By continuing, you agree to our Terms of Service and Privacy Policy.</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, marginTop: 0, alignItems: 'center', padding: 20, backgroundColor: '#fff' },
  logo: { width: 100, height: 100, marginBottom: 20, borderRadius: 20 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 10 },
  subtext: { fontSize: 18, color: '#b3b3b3ff', width: 200, textAlign: 'center', fontStyle: 'italic', marginTop: 10, lineHeight: 25 },
  input: { width: '100%', height: 50, borderColor: '#ccc', borderWidth: 1, paddingHorizontal: 20, borderRadius: 50,fontSize: 16 },
  label: { marginBottom: 5, fontWeight: '600', fontSize: 16 },
  button: { paddingVertical: 15, borderRadius: 50, marginTop: 30, alignItems: 'center' },
  buttonDefault: { backgroundColor: '#007bff' },
  buttonSigningIn: { backgroundColor: '#72adecff' },  
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 50,
    paddingHorizontal: 15,
    height: 50,
    marginBottom: 0,
  },
  icon: {
    marginRight: 10,
  },
  inputWithIcon: {
    flex: 1, // takes the rest of the space
    fontSize: 16,
  },
});

export default AuthScreen;
