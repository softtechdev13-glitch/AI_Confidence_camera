import React, { useRef, useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Dimensions,
  TouchableOpacity,
  Animated,
  StatusBar,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Svg, { Circle, Path, G } from 'react-native-svg';
import { useAppTheme } from '../../Context/ThemeContext';

const AnimatedPath = Animated.createAnimatedComponent(Path);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const { width } = Dimensions.get('window');

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const barData = [
  { mastery: 40, confidence: 30 },
  { mastery: 55, confidence: 45 },
  { mastery: 35, confidence: 55 },
  { mastery: 70, confidence: 50 },
  { mastery: 30, confidence: 60 },
  { mastery: 45, confidence: 40 },
  { mastery: 50, confidence: 35 },
];

const feedbackPoints = [
  { title: 'Vocal Resonance', sub: 'Medium Frequency' },
  { title: 'Filler Words', sub: "Reduce 'Um' occurrences" },
  { title: 'Body Language', sub: 'Highly Expressive' },
];

const insights = [
  'High technical knowledge demonstrated in the recent simulation.',
  'Good presence. Eye contact maintained with the camera consistently.',
  'Tip: Slow down when explaining complex data points to ensure audience absorption.',
  'Tip: Vary vocal tone for emphasis on key results or conclusions.',
];

const BarChart = () => {
  const animVals = useRef(barData.map(() => new Animated.Value(0))).current;

  useEffect(() => {
    Animated.stagger(
      60,
      animVals.map((val) =>
        Animated.timing(val, {
          toValue: 1,
          duration: 800,
          useNativeDriver: false,
        })
      )
    ).start();
  }, []);

  return (
    <View style={chartStyles.container}>
      {barData.map((d, i) => (
        <View key={i} style={chartStyles.col}>
          <View style={chartStyles.barsRow}>
            <View style={chartStyles.barWrapper}>
              <Animated.View
                style={[
                  chartStyles.bar,
                  {
                    backgroundColor: '#0062FF',
                    height: animVals[i].interpolate({
                      inputRange: [0, 1],
                      outputRange: [0, d.mastery],
                    }),
                  },
                ]}
              />
            </View>
            <View style={chartStyles.barWrapper}>
              <Animated.View
                style={[
                  chartStyles.bar,
                  {
                    backgroundColor: '#44D7FF',
                    height: animVals[i].interpolate({
                      inputRange: [0, 1],
                      outputRange: [0, d.confidence],
                    }),
                  },
                ]}
              />
            </View>
          </View>
        </View>
      ))}
    </View>
  );
};



const CircularProgress = ({ percentage }: { percentage: number }) => {
  const animatedValue = useRef(new Animated.Value(0)).current;
  const size = 220;
  const strokeWidth = 15;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: percentage,
      duration: 1500,
      useNativeDriver: false,
    }).start();
  }, [percentage]);

  const strokeDashoffset = animatedValue.interpolate({
    inputRange: [0, 100],
    outputRange: [circumference, 0],
  });

  const dotPos = animatedValue.interpolate({
    inputRange: [0, 100],
    outputRange: [0, 360],
  });

  return (
    <View style={styles.circleWrapper}>
      <Svg width={size} height={size}>
        <G rotation="-90" origin={`${size / 2}, ${size / 2}`}>
        
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="rgba(255,255,255,0.2)"
            strokeWidth={strokeWidth}
            fill="none"
          />
       
          <AnimatedCircle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="white"
            strokeWidth={strokeWidth}
            fill="none"
            strokeDasharray={`${circumference} ${circumference}`}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
          />
        </G>
      </Svg>
   
      <View style={styles.innerCircle}>
        <Text style={styles.percentText}>{percentage}%</Text>
        <Text style={styles.masteryLabel}>Mastery Score</Text>
        <Text style={styles.upText}>UP 5% Since Last Week</Text>
      </View>

   
      <Animated.View 
        style={[
          styles.goldDot,
          {
            transform: [
              {
                rotate: dotPos.interpolate({
                  inputRange: [0, 360],
                  outputRange: ['-90deg', '270deg'],
                }),
              },
              { translateX: radius },
            ],
          },
        ]}
      />
    </View>
  );
};

const ProgressScreen = () => {
  const [activeDay, setActiveDay] = useState('Tue');
  const { gradientColors } = useAppTheme();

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

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.headerTitle}>My Growth Journey</Text>

        <View style={styles.circleContainer}>
          <CircularProgress percentage={85} />
        </View>

      
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statEmoji}>🔥 Active streak</Text>
            <Text style={styles.statValue}>7 Days</Text>
            <Text style={styles.statSub}>Maintain the loop</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statEmoji}>📈 Confidence level</Text>
            <Text style={styles.statValue}>Strong</Text>
            <Text style={styles.statSub}>Based on AI analysis</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statEmoji}>📊 Filler Words</Text>
            <Text style={styles.statValue}>Target: &lt;5</Text>
            <Text style={styles.statSub}>Last Session: 12</Text>
          </View>
        </View>

        <View style={styles.trendCard}>
          <View style={styles.trendHeader}>
            <Text style={styles.trendTitle}>Performance Trend</Text>
            <Text style={styles.trendChartIcon}>📈</Text>
          </View>
          
          <View style={styles.daySelector}>
            {days.map((d) => (
              <TouchableOpacity 
                key={d} 
                style={[styles.dayTab, activeDay === d && styles.dayTabActive]}
                onPress={() => setActiveDay(d)}
              >
                <Text style={[styles.dayTabText, activeDay === d && styles.dayTabTextActive]}>{d}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <BarChart />

          <View style={styles.legendRow}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: '#0062FF' }]} />
              <Text style={styles.legendText}>Mastery</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: '#44D7FF' }]} />
              <Text style={styles.legendText}>Confidence</Text>
            </View>
          </View>
          
          <Text style={styles.evolutionText}>Evolution of technical accuracy & delivery</Text>
        </View>

      
        <View style={styles.feedbackCard}>
          <Text style={styles.feedbackTitle}>Top Feedback Points</Text>
          {feedbackPoints.map((fp, i) => (
            <View key={i} style={styles.feedbackItem}>
              <Text style={styles.feedbackIcon}>▲</Text>
              <View>
                <Text style={styles.feedbackItemTitle}>{fp.title}</Text>
                <Text style={styles.feedbackItemSub}>{fp.sub}</Text>
              </View>
            </View>
          ))}
          
          <TouchableOpacity style={styles.premiumBtn}>
            <Text style={styles.premiumBtnText}>Premium Analytics</Text>
          </TouchableOpacity>
        </View>

      
        <View style={styles.insightsSection}>
          <Text style={styles.insightsHeader}>AI Insights</Text>
          {insights.map((ins, i) => (
            <View key={i} style={styles.insightCard}>
              <View style={styles.insightIconCircle}>
                <Text style={styles.insightCheck}>✓</Text>
              </View>
              <Text style={styles.insightText}>{ins}</Text>
            </View>
          ))}
        </View>

      </ScrollView>
    </View>
  );
};

export default ProgressScreen;

const chartStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 100,
    marginVertical: 15,
  },
  col: {
    flex: 1,
    alignItems: 'center',
  },
  barsRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 4,
  },
  barWrapper: {
    width: 12,
    height: 80,
    justifyContent: 'flex-end',
  },
  bar: {
    width: 12,
    borderRadius: 6,
  },
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 120,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: 'white',
    textAlign: 'center',
    marginBottom: 30,
  },
  circleContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },
  circleWrapper: {
    width: 220,
    height: 220,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  innerCircle: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  percentText: {
    fontSize: 60,
    fontWeight: '900',
    color: 'black',
  },
  masteryLabel: {
    fontSize: 14,
    color: 'rgba(0,0,0,0.6)',
    fontWeight: '700',
    marginTop: -5,
  },
  upText: {
    fontSize: 12,
    color: 'rgba(0,0,0,0.4)',
    marginTop: 5,
  },
  goldDot: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderRadius: 20,
    backgroundColor: '#44D7FF',
    borderWidth: 3,
    borderColor: 'white',
    elevation: 5,
    zIndex: 10,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.6)',
    borderRadius: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  statEmoji: {
    fontSize: 10,
    color: '#333',
    fontWeight: '600',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 14,
    fontWeight: '800',
    color: '#000',
  },
  statSub: {
    fontSize: 9,
    color: '#666',
    marginTop: 2,
  },
  trendCard: {
    backgroundColor: 'rgba(255,255,255,0.7)',
    borderRadius: 24,
    padding: 20,
    marginBottom: 20,
  },
  trendHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  trendTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#000',
  },
  trendChartIcon: {
    fontSize: 20,
  },
  daySelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  dayTab: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  dayTabActive: {
    backgroundColor: '#E5E5EA',
  },
  dayTabText: {
    fontSize: 12,
    color: '#888',
    fontWeight: '600',
  },
  dayTabTextActive: {
    color: '#000',
  },
  legendRow: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 5,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  legendText: {
    fontSize: 12,
    color: '#555',
    fontWeight: '600',
  },
  evolutionText: {
    fontSize: 11,
    color: '#888',
    marginTop: 15,
    fontStyle: 'italic',
  },
  feedbackCard: {
    backgroundColor: 'rgba(255,255,255,0.7)',
    borderRadius: 24,
    padding: 20,
    marginBottom: 24,
  },
  feedbackTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#000',
    marginBottom: 15,
  },
  feedbackItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 15,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  feedbackIcon: {
    fontSize: 12,
    color: '#44D7FF',
    marginTop: 4,
  },
  feedbackItemTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#000',
  },
  feedbackItemSub: {
    fontSize: 12,
    color: '#888',
  },
  premiumBtn: {
    backgroundColor: 'black',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 5,
  },
  premiumBtnText: {
    color: 'white',
    fontSize: 15,
    fontWeight: '700',
  },
  insightsSection: {
    marginBottom: 20,
  },
  insightsHeader: {
    fontSize: 20,
    fontWeight: '800',
    color: '#000',
    marginBottom: 15,
  },
  insightCard: {
    backgroundColor: 'rgba(255,255,255,0.8)',
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 10,
  },
  insightIconCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(68, 215, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  insightCheck: {
    fontSize: 12,
    color: '#0062FF',
    fontWeight: '900',
  },
  insightText: {
    flex: 1,
    fontSize: 12,
    color: '#333',
    lineHeight: 18,
    fontWeight: '500',
  },
});