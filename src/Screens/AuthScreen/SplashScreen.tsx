import React, { useEffect, useRef, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Animated,
  Dimensions,
  TouchableOpacity,
  PanResponder,
  StatusBar,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const { width, height } = Dimensions.get('window');
const SWIPE_THRESHOLD = 200; // kitna swipe karne par navigate ho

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

const SplashScreen = ({ navigation }: { navigation: any }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const buttonFade = useRef(new Animated.Value(0)).current;
  const buttonSlide = useRef(new Animated.Value(60)).current;

  // Arrow ke liye swipe animation
  const arrowX = useRef(new Animated.Value(0)).current;
  const arrowOpacity = useRef(new Animated.Value(1)).current;
  const textOpacity = useRef(new Animated.Value(1)).current;

  // Arrow loop animation
  const loopArrow = () => {
    arrowX.setValue(0);
    Animated.loop(
      Animated.sequence([
        Animated.timing(arrowX, {
          toValue: 12,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(arrowX, {
          toValue: 0,
          duration: 600,
          useNativeDriver: true,
        }),
      ])
    ).start();
  };

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        delay: 400,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        delay: 400,
        useNativeDriver: true,
      }),
    ]).start();

    Animated.parallel([
      Animated.timing(buttonFade, {
        toValue: 1,
        duration: 600,
        delay: 900,
        useNativeDriver: true,
      }),
      Animated.timing(buttonSlide, {
        toValue: 0,
        duration: 600,
        delay: 900,
        useNativeDriver: true,
      }),
    ]).start(() => loopArrow());
  }, []);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderMove: (_, gestureState) => {
        if (gestureState.dx > 0) {
          const clampedX = Math.min(gestureState.dx, SWIPE_THRESHOLD);
          arrowX.setValue(clampedX);
          const progress = clampedX / SWIPE_THRESHOLD;
          textOpacity.setValue(1 - progress);
        }
      },
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dx >= SWIPE_THRESHOLD) {
          Animated.parallel([
            Animated.timing(arrowX, {
              toValue: SWIPE_THRESHOLD,
              duration: 200,
              useNativeDriver: true,
            }),
            Animated.timing(arrowOpacity, {
              toValue: 0,
              duration: 200,
              useNativeDriver: true,
            }),
          ]).start(() => {
            navigation.replace('LoginScreen');
          });
        } else {
          Animated.parallel([
            Animated.timing(arrowX, {
              toValue: 0,
              duration: 300,
              useNativeDriver: true,
            }),
            Animated.timing(textOpacity, {
              toValue: 1,
              duration: 300,
              useNativeDriver: true,
            }),
          ]).start(() => loopArrow());
        }
      },
    })
  ).current;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />

      <LinearGradient
        colors={['#FFFFFF', '#FFFFFF', '#60C8FF', '#1A9FE0']}
        locations={[0, 0.35, 0.65, 1]}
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
          <Text style={styles.subtitle}>Practice. Master. Shine.</Text>
        </Animated.View>

      
        <Animated.View
          style={[
            styles.buttonWrapper,
            {
              opacity: buttonFade,
              transform: [{ translateY: buttonSlide }],
            },
          ]}
        >
          <View style={styles.swipeButton} {...panResponder.panHandlers}>
        
            <Animated.View
              style={[
                styles.arrowCircle,
                {
                  opacity: arrowOpacity,
                  transform: [{ translateX: arrowX }],
                },
              ]}
            >
              <Text style={styles.arrowText}>→</Text>
            </Animated.View>

            {/* Text fade hota hai swipe ke saath */}
            <Animated.Text style={[styles.swipeText, { opacity: textOpacity }]}>
              Swipe To Continue
            </Animated.Text>
          </View>
        </Animated.View>
      </LinearGradient>
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: { flex: 1 },
  gradient: {
    flex: 1,
    paddingTop: 60,
    paddingBottom: 40,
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
    paddingTop: 20,
  },
  iconBox: {
    width: 52,
    height: 52,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.8)',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  iconText: { fontSize: 22, color: 'white' },
  title: {
    fontSize: 40,
    fontWeight: '800',
    color: 'white',
    lineHeight: 48,
    letterSpacing: -1,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.85)',
    letterSpacing: 0.5,
    marginBottom: 36,
  },
  buttonWrapper: { marginTop: 8 },
swipeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderRadius: 50,
    paddingVertical: 6,
    paddingRight: 24,
    paddingLeft: 6,
    alignSelf: 'stretch',
    overflow: 'hidden',  // ← yeh add karo
  },
  arrowCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  arrowText: {
    fontSize: 20,
    color: '#1A9FE0',
    fontWeight: '700',
  },
  swipeText: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 15,
    fontWeight: '500',
    marginLeft: 25,
  },
});