import React, { useEffect, useRef, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  Animated,
  StatusBar,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { ICONS } from '../../Constants/IMAGES';

const { width } = Dimensions.get('window');
const categories = ['Interview', 'Flirting', 'Speech'];


const AnimatedCategory = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const translateY = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const animate = () => {
      Animated.sequence([
        Animated.delay(1200),
        Animated.parallel([
          Animated.timing(translateY, {
            toValue: 40,
            duration: 400,
            useNativeDriver: true,
          }),
          Animated.timing(opacity, {
            toValue: 0,
            duration: 400,
            useNativeDriver: true,
          }),
        ]),
      ]).start(() => {
        setCurrentIndex(prev => (prev + 1) % categories.length);
        translateY.setValue(-40);
        opacity.setValue(0);

        Animated.parallel([
          Animated.timing(translateY, {
            toValue: 0,
            duration: 400,
            useNativeDriver: true,
          }),
          Animated.timing(opacity, {
            toValue: 1,
            duration: 400,
            useNativeDriver: true,
          }),
        ]).start(() => animate());
      });
    };

    animate();
  }, []);

  return (
    <View style={styles.categoryContainer}>
      <Text style={[styles.categoryText, styles.categoryFaded]}>
        {categories[(currentIndex - 1 + categories.length) % categories.length]}
      </Text>
      <Animated.Text
        style={[
          styles.categoryText,
          styles.categoryTextActive,
          { opacity, transform: [{ translateY }] },
        ]}
      >
        {categories[currentIndex]}
      </Animated.Text>
      <Text style={[styles.categoryText, styles.categoryFaded]}>
        {categories[(currentIndex + 1) % categories.length]}
      </Text>
    </View>
  );
};


const LoginScreen = ({ navigation }: { navigation: any }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;
  const buttonFade = useRef(new Animated.Value(0)).current;
  const buttonSlide = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        delay: 200,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        delay: 200,
        useNativeDriver: true,
      }),
    ]).start();

    Animated.parallel([
      Animated.timing(buttonFade, {
        toValue: 1,
        duration: 600,
        delay: 700,
        useNativeDriver: true,
      }),
      Animated.timing(buttonSlide, {
        toValue: 0,
        duration: 600,
        delay: 700,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />

      <LinearGradient
        colors={['#FFFFFF', '#FFFFFF', '#60C8FF', '#1A9FE0']}
        locations={[0, 0.3, 0.65, 1]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={styles.gradient}
      >
   
        <AnimatedCategory />

        <Animated.View
          style={[
            styles.bottomContent,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <View style={styles.iconBox}>
            <Text style={styles.iconText}>✦</Text>
          </View>
          <Text style={styles.title}>AI Confidence{'\n'}Camera</Text>
          <Text style={styles.subtitle}>
            Practice your confidence with AI-{'\n'}powered video coaching.
          </Text>
        </Animated.View>

        <Animated.View
          style={[
            styles.buttonsWrapper,
            {
              opacity: buttonFade,
              transform: [{ translateY: buttonSlide }],
            },
          ]}
        >
          <TouchableOpacity
            style={styles.socialButton}
            activeOpacity={0.85}
            onPress={() => {}}
          >
            <Image source={ICONS.google} style={styles.iconImage} resizeMode="contain" />
            <Text style={styles.socialButtonText}>Continue With Google</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.socialButton}
            activeOpacity={0.85}
            onPress={() => navigation.navigate('AppleScreen')}
          >
            <Image source={ICONS.apple} style={styles.iconImage} resizeMode="contain" />
            <Text style={styles.socialButtonText}>Sign In With Apple</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate('Register')}
            activeOpacity={0.7}
          >
            <Text style={styles.bottomText}>
              Don't have an account?{' '}
              <Text style={styles.joinText}>Join Now</Text>
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </LinearGradient>
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
    paddingTop: 60,
    paddingBottom: 44,
    paddingHorizontal: 28,
  },
  categoryContainer: {
    flex: 1,
    justifyContent: 'center',
    marginTop: 40,
    overflow: 'hidden',
  },
  categoryText: {
    fontSize: 48,
    fontWeight: '700',
    lineHeight: 72,
    letterSpacing: -1,
  },
  categoryFaded: {
    color: 'rgba(0,0,0,0.12)',
  },
  categoryTextActive: {
    color: 'rgba(0,0,0,0.85)',
    fontSize: 52,
  },
  bottomContent: {
    marginTop: 'auto',
    paddingTop: 10,
  },
  iconBox: {
    width: 52,
    height: 52,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.8)',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  iconText: {
    fontSize: 22,
    color: 'white',
  },
  title: {
    fontSize: 38,
    fontWeight: '800',
    color: 'white',
    lineHeight: 46,
    letterSpacing: -1,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.85)',
    lineHeight: 20,
    marginBottom: 28,
  },
  buttonsWrapper: {
    gap: 12,
    marginTop: 8,
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    borderRadius: 50,
    paddingVertical: 16,
    paddingHorizontal: 24,
    gap: 10,
  },
  googleIcon: {
    fontSize: 16,
    fontWeight: '700',
    color: '#4285F4',
  },
  appleIcon: {
    fontSize: 18,
    color: '#000',
  },
  iconImage: {
    width: 22,
    height: 22,
  },
  socialButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1a1a1a',
    letterSpacing: 0.2,
  },
  bottomText: {
    textAlign: 'center',
    fontSize: 13,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
  },
  joinText: {
    color: 'white',
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
});