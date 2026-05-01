import React, { useEffect, useRef, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  StatusBar,
  Dimensions,
  ScrollView,
  FlatList,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedScrollHandler,
  interpolate,
  Extrapolation,
  runOnJS,
  withSpring,
  withDecay,
  cancelAnimation,
} from 'react-native-reanimated';
import {
  PanGestureHandler,
  GestureHandlerRootView,
  PanGestureHandlerGestureEvent,
} from 'react-native-gesture-handler';
import LinearGradient from 'react-native-linear-gradient';
import ReactNativeHapticFeedback from 'react-native-haptic-feedback';
import { COLORS } from '../../Constants/COLORS';
import { SIZES } from '../../Constants/SIZES';

const { width, height } = Dimensions.get('window');

const categories = [
  'Speech',
  'Interview',
  'Daily',
  'Presentation',
  'Flirting',
];

const ITEM_HEIGHT = 80;
const hapticOptions = {
  enableVibrateFallback: true,
  ignoreAndroidSystemSettings: false,
};


const WheelPicker = () => {
  const translateY = useSharedValue(-ITEM_HEIGHT);
  const [selectedIndex, setSelectedIndex] = useState(1);
  const lastIndex = useSharedValue(1);

  const triggerHaptic = () => {
    ReactNativeHapticFeedback.trigger('selection', hapticOptions);
  };

  const onGestureEvent = (event: PanGestureHandlerGestureEvent) => {
    'worklet';
    translateY.value = event.nativeEvent.translationY + (lastIndex.value * -ITEM_HEIGHT);
    
    const totalHeight = categories.length * ITEM_HEIGHT;
    const index = Math.round(-translateY.value / ITEM_HEIGHT);
    const clampedIndex = ((index % categories.length) + categories.length) % categories.length;
    
    runOnJS(setSelectedIndex)(clampedIndex);
  };

  const onHandlerStateChange = (event: any) => {
    'worklet';
    if (event.nativeEvent.state === 5) { // END
      const index = Math.round(-translateY.value / ITEM_HEIGHT);
      
      translateY.value = withSpring(-index * ITEM_HEIGHT, {
        damping: 20,
        stiffness: 150,
      });
      lastIndex.value = index;
      runOnJS(triggerHaptic)();
    }
  };

  const AnimatedItem = ({ item, index }: { item: string; index: number }) => {
    const animatedStyle = useAnimatedStyle(() => {
      const totalHeight = categories.length * ITEM_HEIGHT;
      let relativePos = ((index * ITEM_HEIGHT + translateY.value) % totalHeight);
      
      if (relativePos > totalHeight / 2) relativePos -= totalHeight;
      if (relativePos < -totalHeight / 2) relativePos += totalHeight;
      
      const normalizedPos = relativePos / ITEM_HEIGHT;

      const opacity = interpolate(
        normalizedPos,
        [-1.5, -1, 0, 1, 1.5],
        [0, 0.4, 1, 0.4, 0],
        Extrapolation.CLAMP
      );

      const scale = interpolate(
        normalizedPos,
        [-1, 0, 1],
        [0.75, 1.3, 0.75],
        Extrapolation.CLAMP
      );

      const rotateX = interpolate(
        normalizedPos,
        [-1, 0, 1],
        [30, 0, -30],
        Extrapolation.CLAMP
      );

      const itemTranslateY = interpolate(
        normalizedPos,
        [-1, 0, 1],
        [ITEM_HEIGHT * 0.05, 0, -ITEM_HEIGHT * 0.05],
        Extrapolation.CLAMP
      );

      return {
        opacity,
        transform: [
          { scale },
          { rotateX: `${rotateX}deg` },
          { translateY: itemTranslateY },
        ],
      };
    });

    const isSelected = index === selectedIndex;

    return (
      <Animated.View style={[pickerStyles.itemWrapper, animatedStyle]}>
        <View style={pickerStyles.item}>
          {isSelected && <View style={pickerStyles.indicator} />}
          <Text
            style={[
              pickerStyles.itemText,
              isSelected && pickerStyles.itemTextActive,
            ]}
          >
            {item}
          </Text>
        </View>
      </Animated.View>
    );
  };

  return (
    <View style={pickerStyles.container}>
      <PanGestureHandler
        onGestureEvent={onGestureEvent}
        onHandlerStateChange={onHandlerStateChange}
      >
        <Animated.View style={{ height: ITEM_HEIGHT * 3, justifyContent: 'center' }}>
          {categories.map((item, index) => (
            <AnimatedItem key={index} item={item} index={index} />
          ))}
        </Animated.View>
      </PanGestureHandler>
      
      <LinearGradient
        colors={['rgba(255,255,255,1)', 'rgba(255,255,255,0)']}
        style={pickerStyles.topFade}
        pointerEvents="none"
      />
      <LinearGradient
        colors={['rgba(255,255,255,0)', 'rgba(255,255,255,1)']}
        style={pickerStyles.bottomFade}
        pointerEvents="none"
      />
    </View>
  );
};

const StatCard = ({ icon, label, value }: { icon: string; label: string; value: string }) => (
  <View style={styles.statCard}>
    <Text style={styles.statLabel}>{label}</Text>
    <View style={styles.statRow}>
      <Text style={styles.statIcon}>{icon}</Text>
      <Text style={styles.statValue}>{value}</Text>
    </View>
  </View>
);


const VideoCard = ({ name, role, isAdd }: { name?: string; role?: string; isAdd?: boolean }) => (
  <View style={styles.videoCard}>
    {isAdd ? (
      <View style={styles.addCard}>
        <View style={styles.addCircle}>
          <Text style={styles.addIcon}>+</Text>
        </View>
      </View>
    ) : (
      <View style={styles.videoThumb}>
        <LinearGradient colors={['rgba(0,0,0,0.1)', 'rgba(0,0,0,0.6)']} style={styles.videoGradient}>
          <View style={styles.playBtn}>
            <Text style={styles.playIcon}>▶</Text>
          </View>
        </LinearGradient>
      </View>
    )}
    {!isAdd && (
      <View style={styles.videoInfo}>
        <Text style={styles.videoName}>{name}</Text>
        <Text style={styles.videoRole}>{role}</Text>
      </View>
    )}
  </View>
);


const HomeScreen = ({ navigation }: { navigation: any }) => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

     
      <LinearGradient
        colors={['#1A9FE0', '#60C8FF', '#FFFFFF']}
        locations={[0, 0.4, 1]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.topSection}>
       
          <View style={styles.header}>
            <View>
              <Text style={styles.headerName}>James Michael</Text>
              <Text style={styles.headerSub}>Ready to level up?</Text>
            </View>
            <TouchableOpacity style={styles.premiumBadge}>
              <Text style={styles.premiumText}>⭐ Premium</Text>
            </TouchableOpacity>
          </View>

        
          <WheelPicker />

    
          <Text style={styles.topSubtitle}>
            Turn pressure into precision with AI-driven{'\n'}mock simulations.
          </Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.statsContainer}
          >
            <StatCard icon="🔥" label="STREAK" value="5 days" />
            <StatCard icon="🎯" label="AVG SCORE" value="78/100" />
            <StatCard icon="📉" label="FILLERS REDUCED" value="-32%" />
            <StatCard icon="🎬" label="SESSIONS" value="24" />
          </ScrollView>
        </View>

        
        <View style={styles.whiteSection}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>Proven Results</Text>
              <Text style={styles.sectionSubtitle}>
                The edge they found, the goals they crushed.
              </Text>
            </View>
            <TouchableOpacity>
              <Text style={styles.viewAll}>View All</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.videosContainer}
          >
            <VideoCard name="Sarah Khan" role="Sales Manager" />
            <VideoCard name="Sarah Khan" role="Sales Manager" />
            <VideoCard name="Sarah Khan" role="Sales Manager" />
            <VideoCard isAdd />
          </ScrollView>
        </View>
      </ScrollView>
    </View>
  );
};

export default HomeScreen;

const pickerStyles = StyleSheet.create({
  container: {
    height: ITEM_HEIGHT * 3,
    marginTop: 20,
    overflow: 'hidden',
  },
  itemWrapper: {
    height: ITEM_HEIGHT,
    justifyContent: 'center',
    paddingLeft: 40,
    position: 'absolute',
    left: 0,
    right: 0,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemText: {
    fontSize: 54,
    fontWeight: '700',
    color: 'rgba(0,0,0,0.2)',
    letterSpacing: -1,
  },
  itemTextActive: {
    color: '#000',
    fontWeight: '800',
  },
  indicator: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#1A9FE0',
    position: 'absolute',
    left: -30,
  },
  topFade: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: ITEM_HEIGHT * 0.8,
    zIndex: 1,
  },
  bottomFade: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: ITEM_HEIGHT * 0.8,
    zIndex: 1,
  },
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollView: {
    flex: 1,
  },
  topSection: {
    paddingTop: 60,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    marginBottom: 10,
  },
  headerName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000',
  },
  headerSub: {
    fontSize: 13,
    color: '#555',
    marginTop: 2,
  },
  premiumBadge: {
    backgroundColor: '#FFD700',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  premiumText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#000',
  },
  topSubtitle: {
    fontSize: 15,
    color: 'rgba(255,255,255,0.95)',
    lineHeight: 22,
    paddingHorizontal: 24,
    marginTop: 30,
    marginBottom: 20,
  },
  statsContainer: {
    paddingHorizontal: 24,
    gap: 12,
  },
  statCard: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 14,
    padding: 12,
    minWidth: 100,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  statLabel: {
    fontSize: 9,
    color: 'rgba(255,255,255,0.7)',
    fontWeight: '700',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  statIcon: {
    fontSize: 16,
  },
  statValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#fff',
  },
  whiteSection: {
    paddingVertical: 30,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#000',
  },
  sectionSubtitle: {
    fontSize: 13,
    color: '#888',
    marginTop: 2,
  },
  viewAll: {
    fontSize: 14,
    color: '#000',
    fontWeight: '600',
    marginTop: 5,
  },
  videosContainer: {
    paddingHorizontal: 24,
    gap: 16,
  },
  videoCard: {
    width: 160,
  },
  videoThumb: {
    width: 160,
    height: 220,
    borderRadius: 20,
    backgroundColor: '#eee',
    overflow: 'hidden',
    marginBottom: 10,
  },
  videoGradient: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    padding: 15,
  },
  playBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  playIcon: {
    color: '#fff',
    fontSize: 14,
  },
  videoInfo: {
    paddingLeft: 4,
  },
  videoName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#000',
  },
  videoRole: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
  addCard: {
    width: 160,
    height: 220,
    borderRadius: 20,
    backgroundColor: '#F8F8F8',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#eee',
    borderStyle: 'dashed',
  },
  addCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addIcon: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '300',
  },
});