import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import { RootStackParamList } from '../navigation/AppNavigator';
import DotLoader from "../components/DotLoader";

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

const SplashScreen: React.FC<Props> = ({ navigation }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Auth'); // Navigate to login/register
    }, 3000); // 3 seconds splash
    return () => clearTimeout(timer);
  }, []);

  return (
    <LinearGradient
      colors={['rgba(237, 245, 255)', '#ffffff', 'rgba(237, 245, 255)']} // Light blue → white → light blue
      style={styles.container}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
    >
      <Image source={require('../../assets/icon-for-splash.png')} style={styles.logo} />
      <Text style={styles.text}>LingoPDF</Text>
      <Text style={styles.subtext}>Translate Instantly</Text>
      <DotLoader size={8} color="#007bff" style={{ marginTop: 30 }} />
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  logo: { width: 150, height: 150, marginBottom: 20,borderRadius:26 },
  text: { fontSize: 30, fontWeight: 'condensedBold', color: '#000000ff',fontFamily: 'Arial' },
  subtext: { fontSize: 15, color: '#b3b3b3ff' },
});
    
export default SplashScreen;
