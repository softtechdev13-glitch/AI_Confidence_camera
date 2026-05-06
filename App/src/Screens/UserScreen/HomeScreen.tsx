import React, { useCallback, useEffect, useRef, useState, memo } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  StatusBar,
  Dimensions,
  ScrollView,
  FlatList,
  Platform,
  Image,
} from 'react-native';

import {
  GestureDetector,
  Gesture,
  GestureHandlerRootView,
} from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedScrollHandler,
  interpolate,
  Extrapolation,
  withSpring,
  runOnJS,
  useAnimatedReaction,
  useDerivedValue,
  FadeIn,
  FadeOut,
  SlideInDown,
  SlideOutDown,
  interpolateColor,
} from 'react-native-reanimated';
// Removed Lucide imports to fix black screen
import LinearGradient from 'react-native-linear-gradient';
import ReactNativeHapticFeedback from 'react-native-haptic-feedback';
import { COLORS } from '../../Constants/COLORS';
import { SIZES } from '../../Constants/SIZES';
import { ICONS } from '../../Constants/IMAGES';
import { useAppTheme } from '../../Context/ThemeContext';



const { width, height } = Dimensions.get('window');

const categories = [
  'Speech',
  'Interview',
  'Daily',
  'Presentation',
  'Flirting',
];


const videosData = [
  { 
    id: '1', 
    name: 'Sarah Khan', 
    role: '92% Proficiency', 
    thumbnail: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300&auto=format&fit=crop' 
  },
  { 
    id: '2', 
    name: 'James Michael', 
    role: '88% Proficiency', 
    thumbnail: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=300&auto=format&fit=crop' 
  },
  { 
    id: '3', 
    name: 'Ayesha Malik', 
    role: '95% Proficiency', 
    thumbnail: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=300&auto=format&fit=crop' 
  },
  { id: 'add', isAdd: true },
];

const ITEM_HEIGHT = 70;
const hapticOptions = {
  enableVibrateFallback: true,
  ignoreAndroidSystemSettings: false,
};


const WheelPicker = memo(({ onSelectionChange }: { onSelectionChange: (category: string) => void }) => {
  const translateY = useSharedValue(-ITEM_HEIGHT);
  const [selectedIndex, setSelectedIndex] = useState(1);
  const startY = useSharedValue(0);

  const triggerHaptic = () => {
    ReactNativeHapticFeedback.trigger('impactLight', hapticOptions);
  };

  const gesture = Gesture.Pan()
    .onStart(() => {
      startY.value = translateY.value;
    })
    .onUpdate((event) => {
      translateY.value = event.translationY + startY.value;
    })
    .onEnd((event) => {
      const snapPoint = Math.round(-translateY.value / ITEM_HEIGHT) * -ITEM_HEIGHT;
      const currentIndex = Math.round(-snapPoint / ITEM_HEIGHT);
      const clampedIndex = ((currentIndex % categories.length) + categories.length) % categories.length;
      runOnJS(onSelectionChange)(categories[clampedIndex]);
      translateY.value = withSpring(snapPoint, {
        damping: 30,
        stiffness: 150,
        mass: 1,
        velocity: event.velocityY,
      }, (finished) => {
        if (finished) {
          runOnJS(setSelectedIndex)(clampedIndex);
        }
      });
    });

  useAnimatedReaction(
    () => Math.round(-translateY.value / ITEM_HEIGHT),
    (currentIndex, previousIndex) => {
      if (previousIndex !== null && currentIndex !== previousIndex) {
        runOnJS(triggerHaptic)();
      }
    }
  );

  const AnimatedItem = ({ item, index }: { item: string; index: number }) => {
    const animatedStyle = useAnimatedStyle(() => {
      const totalHeight = categories.length * ITEM_HEIGHT;
      let relativePos = (index * ITEM_HEIGHT + translateY.value) % totalHeight;

      if (relativePos > totalHeight / 2) relativePos -= totalHeight;
      if (relativePos < -totalHeight / 2) relativePos += totalHeight;

      const normalizedPos = relativePos / ITEM_HEIGHT;

      const opacity = interpolate(
        normalizedPos,
        [-2, -1, 0, 1, 2],
        [0, 0.5, 1, 0.5, 0],
        Extrapolation.CLAMP
      );

      const scale = interpolate(
        normalizedPos,
        [-1, 0, 1],
        [0.75, 1.35, 0.75],
        Extrapolation.CLAMP
      );

      const rotateX = interpolate(
        normalizedPos,
        [-1, 0, 1],
        [35, 0, -35],
        Extrapolation.CLAMP
      );

      const itemTranslateY = interpolate(
        normalizedPos,
        [-1, 0, 1],
        [ITEM_HEIGHT * 0.2, 0, -ITEM_HEIGHT * 0.2],
        Extrapolation.CLAMP
      );


      const translateX = interpolate(
        normalizedPos,
        [-1, 0, 1],
        [-15, 0, -15],
        Extrapolation.CLAMP
      );

      return {
        opacity,
        transform: [
          { perspective: 1000 },
          { translateY: relativePos + itemTranslateY },
          { translateX },
          { rotateX: `${rotateX}deg` },
          { scale },
        ],
        zIndex: Math.abs(normalizedPos) < 0.5 ? 10 : 1,
      };
    });

    const textStyle = useAnimatedStyle(() => {
      const totalHeight = categories.length * ITEM_HEIGHT;
      let relativePos = (index * ITEM_HEIGHT + translateY.value) % totalHeight;
      if (relativePos > totalHeight / 2) relativePos -= totalHeight;
      if (relativePos < -totalHeight / 2) relativePos += totalHeight;

      const normalizedPos = Math.abs(relativePos / ITEM_HEIGHT);

      const color = interpolateColor(
        normalizedPos,
        [0, 0.5],
        ['#000000', 'rgba(0,0,0,0.5)']
      );

      return { color };
    });

    const dotStyle = useAnimatedStyle(() => {
      const totalHeight = categories.length * ITEM_HEIGHT;
      let relativePos = (index * ITEM_HEIGHT + translateY.value) % totalHeight;
      if (relativePos > totalHeight / 2) relativePos -= totalHeight;
      if (relativePos < -totalHeight / 2) relativePos += totalHeight;

      const normalizedPos = Math.abs(relativePos / ITEM_HEIGHT);
      const opacity = interpolate(normalizedPos, [0, 0.3], [1, 0], Extrapolation.CLAMP);
      const scale = interpolate(normalizedPos, [0, 0.3], [1, 0], Extrapolation.CLAMP);

      return {
        opacity,
        transform: [{ scale }],
      };
    });

    return (
      <Animated.View style={[pickerStyles.itemWrapper, animatedStyle]}>
        <View style={pickerStyles.item}>
          <Animated.View style={[pickerStyles.indicator, dotStyle]} />
          <Animated.Text style={[pickerStyles.itemText, textStyle]}>
            {item}
          </Animated.Text>
        </View>
      </Animated.View>
    );
  };

  return (
    <GestureHandlerRootView style={pickerStyles.container}>
      <GestureDetector gesture={gesture}>
        <Animated.View style={pickerStyles.pickerInner}>
          {categories.map((item, index) => (
            <AnimatedItem key={index} item={item} index={index} />
          ))}
        </Animated.View>
      </GestureDetector>


    </GestureHandlerRootView>
  );
});

const StatCard = ({ icon, label, value }: { icon: string; label: string; value: string }) => (
  <View style={styles.statCard}>
    <Text style={styles.statLabel}>{label}</Text>
    <View style={styles.statRow}>
      <Text style={styles.statIcon}>{icon}</Text>
      <Text style={styles.statValue}>{value}</Text>
    </View>
  </View>
);


const VideoCard = ({ name, role, isAdd, thumbnail }: { name?: string; role?: string; isAdd?: boolean; thumbnail?: string }) => (
  <View style={styles.videoCard}>
    {isAdd ? (
      <View style={styles.addCard}>
        <View style={styles.addCircle}>
          <Text style={styles.addIcon}>+</Text>
        </View>
      </View>
    ) : (
      <View style={styles.videoThumb}>
        {thumbnail ? (
          <Image source={{ uri: thumbnail }} style={StyleSheet.absoluteFill} />
        ) : (
          <View style={[StyleSheet.absoluteFill, { backgroundColor: '#eee' }]} />
        )}
        <LinearGradient colors={['rgba(0,0,0,0.1)', 'rgba(0,0,0,0.6)']} style={styles.videoGradient}>
          <View style={styles.playBtn}>
            <Text style={[styles.playIcon, { color: '#0062FF' }]}>▶</Text>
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


import { useNavigation } from '@react-navigation/native';

const FloatingMenu = () => {
  const navigation = useNavigation<any>();
  const [expanded, setExpanded] = useState(false);

  return (
    <View
      style={{
        position: 'absolute',
        bottom: 120,
        right: 24,
        alignItems: 'center',
        zIndex: 999
      }}
    >
      {expanded ? (
        <View
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            borderRadius: 35,
            padding: 8,
            alignItems: 'center',
            borderWidth: 1,
            borderColor: 'rgba(0, 0, 0, 0.1)',
            elevation: 8,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 4.65,
          }}
        >
          <TouchableOpacity style={{ width: 50, height: 50, justifyContent: 'center', alignItems: 'center', marginVertical: 4 }}>
            <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(0, 0, 0, 0.05)', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#FFD700' }}>
              <Text style={{ color: '#000', fontSize: 18 }}>👑</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity 
            style={{ width: 50, height: 50, justifyContent: 'center', alignItems: 'center', marginVertical: 4 }}
            onPress={() => {
              setExpanded(false);
              navigation.navigate('CameraScreen');
            }}
          >
            <Text style={{ color: '#000', fontSize: 22 }}>📹</Text>
          </TouchableOpacity>
          <TouchableOpacity style={{ width: 50, height: 50, justifyContent: 'center', alignItems: 'center', marginVertical: 4 }}>
            <Text style={{ color: '#000', fontSize: 22 }}>⏱️</Text>
          </TouchableOpacity>
          <TouchableOpacity style={{ width: 50, height: 50, justifyContent: 'center', alignItems: 'center', marginVertical: 4 }}>
            <Text style={{ color: '#000', fontSize: 22 }}>⚙️</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: 'rgba(0, 0, 0, 0.05)', justifyContent: 'center', alignItems: 'center', marginTop: 8, borderWidth: 1, borderColor: 'rgba(0, 0, 0, 0.1)' }}
            onPress={() => setExpanded(false)}
          >
            <Text style={{ color: '#000', fontSize: 24, fontWeight: 'bold' }}>✕</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <TouchableOpacity
          style={{
            width: 64,
            height: 64,
            borderRadius: 32,
            backgroundColor: 'rgba(255, 255, 255, 0.9)',
            justifyContent: 'center',
            alignItems: 'center',
            borderWidth: 1,
            borderColor: 'rgba(0, 0, 0, 0.1)',
            elevation: 8,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 4.65,
          }}
          onPress={() => setExpanded(true)}
        >
          <Image
            source={ICONS.plus}
            style={{ width: 32, height: 32, resizeMode: 'contain', tintColor: 'black' }}
          />
        </TouchableOpacity>
      )}
    </View>
  );
};




const HomeScreen = ({ navigation }: { navigation: any }) => {
  const { gradientColors, setCategory } = useAppTheme();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />


      <LinearGradient
        colors={gradientColors as any}
        locations={[0, 0.45, 0.9]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.1, y: 0.8 }}
        style={StyleSheet.absoluteFill}
      />

      <View style={styles.header}>
        <View>
          <Text style={styles.headerName}>James Michael</Text>
          <Text style={styles.headerSub}>Ready to level up?</Text>
        </View>
        <TouchableOpacity style={styles.premiumBadge}>
          <Text style={styles.premiumText}>⭐ Premium</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 140 }}
      >
        <View style={styles.topSection}>
          <WheelPicker onSelectionChange={setCategory} />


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

          <FlatList
            data={videosData}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.videosContainer}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <VideoCard
                name={item.name}
                role={item.role}
                isAdd={item.isAdd}
                thumbnail={item.thumbnail}
              />
            )}
          />
        </View>
      </ScrollView>

      <FloatingMenu />
    </View>
  );
};

export default HomeScreen;

const pickerStyles = StyleSheet.create({
  container: {
    height: ITEM_HEIGHT * 3.2,
    marginTop: 20,
    justifyContent: 'center',
    alignItems: 'flex-start',
    backgroundColor: 'transparent',
    marginLeft: 110
  },
  pickerInner: {
    height: ITEM_HEIGHT * 3.2,
    width: width,
    justifyContent: 'center',
    alignItems: 'flex-start',

  },
  itemWrapper: {
    height: ITEM_HEIGHT,
    justifyContent: 'center',
    alignItems: 'flex-start',
    position: 'absolute',
    width: width,
    paddingRight: 40,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemText: {
    fontSize: 40,
    fontWeight: '900',
    letterSpacing: -1.5,
  },
  indicator: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#0062FF',
    position: 'absolute',
    left: -25,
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
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 10,
    zIndex: 100,
  },
  headerName: {
    fontSize: 18,
    fontWeight: '700',
    color: 'white',
  },
  headerSub: {
    fontSize: 13,
    color: '#fff',
    marginTop: 2,
    marginLeft: 8,
  },
  premiumBadge: {
    backgroundColor: 'transparent',
    paddingHorizontal: 12,
    paddingVertical: 2,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#000'
  },
  premiumText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#000',
  },
  topSubtitle: {
    fontSize: 15,
    color: 'black',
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
    color: 'gray',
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
    color: 'black',
  },
  whiteSection: {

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
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#0062FF',
  },
  playIcon: {
    color: '#fff',
    fontSize: 20,
    marginLeft: 3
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