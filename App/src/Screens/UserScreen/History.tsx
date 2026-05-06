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
  Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useAppTheme } from '../../Context/ThemeContext';
import Svg, {
  Polygon,
  Line,
  Circle,
  Path,
  Rect,
  G,
  Text as SvgText,
} from 'react-native-svg';

const { width } = Dimensions.get('window');

const RADAR_SIZE = width - 48;
const CENTER = RADAR_SIZE / 2;
const RADIUS = RADAR_SIZE / 2 - 50;

const labels = ['CLARITY', 'PACE (R)', 'CONFIDENCE', 'VOCABULARY', 'PACE (L)'];
const gridLevels = ['20%', '40%', '60%', '80%', '100%'];
const numAxes = labels.length;

const dataPoints = [0.72, 0.65, 0.80, 0.55, 0.68]; // 0 to 1 scale

const getPoint = (index: number, value: number, total: number, radius: number) => {
  const angle = (Math.PI * 2 * index) / total - Math.PI / 2;
  return {
    x: CENTER + radius * value * Math.cos(angle),
    y: CENTER + radius * value * Math.sin(angle),
  };
};

const getLabelPoint = (index: number, total: number) => {
  const angle = (Math.PI * 2 * index) / total - Math.PI / 2;
  const r = RADIUS + 40;
  return {
    x: CENTER + r * Math.cos(angle),
    y: CENTER + r * Math.sin(angle),
  };
};

// ---- Charts & Components for History Tab ----

const QuickSummary = () => (
  <View style={styles.quickSummaryRow}>
    <View style={styles.summaryCard}>
      <View style={styles.summaryCardHeader}>
        <Text style={styles.summaryCardTitle}>Total Sessions</Text>
        <View style={styles.infoDot} />
      </View>
      <Text style={styles.summaryCardValue}>42</Text>
    </View>
    <View style={styles.summaryCard}>
      <View style={styles.summaryCardHeader}>
        <Text style={styles.summaryCardTitle}>Best Score</Text>
        <View style={styles.infoDot} />
      </View>
      <Text style={styles.summaryCardValue}>92%</Text>
    </View>
    <View style={styles.summaryCard}>
      <View style={styles.summaryCardHeader}>
        <Text style={styles.summaryCardTitle}>Improvement</Text>
        <View style={styles.infoDot} />
      </View>
      <View style={styles.summaryValueRow}>
        <Text style={styles.summaryCardValue}>+16</Text>
        <Text style={styles.trendIcon}>📈</Text>
      </View>
    </View>
  </View>
);

const HistoryItem = ({ title, date, time, progress }: { title: string, date: string, time: string, progress: number }) => (
  <View style={styles.historyCard}>
    <View style={styles.historyItemMain}>
      <View style={styles.thumbnailContainer}>
        <Image 
          source={{ uri: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=100&auto=format&fit=crop' }} 
          style={styles.thumbnail} 
        />
      </View>
      <View style={styles.historyInfo}>
        <Text style={styles.historyItemTitle}>{title}</Text>
        <View style={styles.dateTimeRow}>
          <View>
            <Text style={styles.dateTimeLabel}>Date:</Text>
            <Text style={styles.dateTimeValue}>{date}</Text>
          </View>
          <View style={{ marginLeft: 20 }}>
            <Text style={styles.dateTimeLabel}>Time:</Text>
            <Text style={styles.dateTimeValue}>{time}</Text>
          </View>
        </View>
        <View style={styles.statsRow}>
          <Text style={styles.statMini}>⏱ 20s</Text>
          <Text style={styles.statMini}>📊 Filler Count: 12 (7/min)</Text>
          <Text style={styles.statMini}>💡 Key Points: High Clarity</Text>
        </View>
      </View>
      <View style={styles.progressCircleContainer}>
        <Svg width={50} height={50} viewBox="0 0 50 50">
          <Circle cx="25" cy="25" r="20" stroke="#E2E8F0" strokeWidth="4" fill="none" />
          <Circle 
            cx="25" cy="25" r="20" 
            stroke="#0062FF" strokeWidth="4" fill="none" 
            strokeDasharray={`${progress * 1.25} 125`} 
            strokeLinecap="round" 
            transform="rotate(-90 25 25)"
          />
          <SvgText x="25" y="28" fontSize="10" fontWeight="bold" textAnchor="middle" fill="#0F172A">
            {progress}%
          </SvgText>
        </Svg>
      </View>
    </View>
  </View>
);

const FillerTrendChart = () => (
  <View style={styles.fillerTrendCard}>
    <Text style={styles.chartTitle}>Filler Reduction Trend</Text>
    <Text style={styles.chartSub}>Last 4 weeks</Text>
    <View style={styles.trendChartContainer}>
      <Svg width={width - 80} height={150}>
        <Path 
          d="M 10 20 C 50 20, 150 120, 200 80 S 300 40, 350 100" 
          stroke="#22D3EE" strokeWidth="15" fill="none" strokeLinecap="round" opacity="0.6"
        />
        <Path 
          d="M 10 20 C 50 20, 150 120, 200 80 S 300 40, 350 100" 
          stroke="#22D3EE" strokeWidth="8" fill="none" strokeLinecap="round"
        />
        <Circle cx="10" cy="20" r="4" fill="white" stroke="#22D3EE" strokeWidth="2" />
        <Circle cx="200" cy="80" r="4" fill="white" stroke="#22D3EE" strokeWidth="2" />
        <Circle cx="350" cy="100" r="4" fill="white" stroke="#22D3EE" strokeWidth="2" />
      </Svg>
      <View style={styles.chartLabelsRow}>
        <Text style={styles.chartLabel}>1 week</Text>
        <Text style={styles.chartLabel}>2 week</Text>
        <Text style={styles.chartLabel}>3 week</Text>
        <Text style={styles.chartLabel}>4 week</Text>
      </View>
    </View>
    <Text style={styles.trendDesc}>
      Minim dolor in amet nulla laboris enim dolore consequat...
    </Text>
  </View>
);

const ConfidenceChart = () => {
  const [selectedRange, setSelectedRange] = useState('3d');
  const ranges = ['24h', '1d', '3d', '1w', '3w', '1m'];

  return (
    <View style={styles.confidenceCard}>
      <View style={styles.chartHeaderRow}>
        <View>
          <Text style={styles.chartTitle}>Confidence Score</Text>
          <Text style={styles.chartSub}>Weekly Data</Text>
        </View>
        <Text style={styles.filterIcon}>≡</Text>
      </View>
      <View style={styles.barChartContainer}>
        <Svg width={width - 80} height={120}>
          {[40, 70, 30, 85, 60, 95, 45, 100, 55, 80, 50].map((h, i) => (
            <Rect 
              key={i}
              x={i * 25}
              y={120 - h}
              width={12}
              height={h}
              rx={6}
              fill={i === 7 ? '#0062FF' : '#22D3EE'}
              opacity={i % 3 === 0 ? 0.6 : 1}
            />
          ))}
        </Svg>
      </View>
      <View style={styles.rangeSelector}>
        {ranges.map(range => (
          <TouchableOpacity 
            key={range} 
            style={[styles.rangeBtn, selectedRange === range && styles.rangeBtnActive]}
            onPress={() => setSelectedRange(range)}
          >
            <Text style={[styles.rangeText, selectedRange === range && styles.rangeTextActive]}>
              {range}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const RadarChart = () => {
  const animVal = useRef(new Animated.Value(0)).current;
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    animVal.addListener(({ value }) => setProgress(value));
    Animated.timing(animVal, {
      toValue: 1,
      duration: 1200,
      useNativeDriver: false,
    }).start();
    return () => animVal.removeAllListeners();
  }, []);

  const getGridPoints = (level: number) => {
    return Array.from({ length: numAxes }, (_, i) => {
      const p = getPoint(i, level, numAxes, RADIUS);
      return `${p.x},${p.y}`;
    }).join(' ');
  };


  const getDataPoints = () => {
    return Array.from({ length: numAxes }, (_, i) => {
      const p = getPoint(i, dataPoints[i] * progress, numAxes, RADIUS);
      return `${p.x},${p.y}`;
    }).join(' ');
  };

  const gridLevelValues = [0.2, 0.4, 0.6, 0.8, 1.0];

  return (
    <Svg width={RADAR_SIZE} height={RADAR_SIZE}>
    
      {gridLevelValues.map((level, i) => (
        <Polygon
          key={i}
          points={getGridPoints(level)}
          fill="none"
          stroke="#E2E8F0"
          strokeWidth={1}
        />
      ))}

    
      {Array.from({ length: numAxes }, (_, i) => {
        const p = getPoint(i, 1, numAxes, RADIUS);
        return (
          <Line
            key={i}
            x1={CENTER}
            y1={CENTER}
            x2={p.x}
            y2={p.y}
            stroke="#E2E8F0"
            strokeWidth={1}
          />
        );
      })}

      
      {gridLevelValues.map((level, i) => {
        const p = getPoint(0, level, numAxes, RADIUS);
        return (
          <SvgText
            key={i}
            x={CENTER}
            y={p.y - 4}
            fontSize="8"
            fill="#94A3B8"
            textAnchor="middle"
          >
            {gridLevels[i]}
          </SvgText>
        );
      })}

      <Polygon
        points={getDataPoints()}
        fill="rgba(168, 85, 247, 0.35)"
        stroke="#22D3EE"
        strokeWidth={2}
      />

      {Array.from({ length: numAxes }, (_, i) => {
        const p = getPoint(i, dataPoints[i] * progress, numAxes, RADIUS);
        return (
          <Circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={3}
            fill="#22D3EE"
          />
        );
      })}

      
      {Array.from({ length: numAxes }, (_, i) => {
        const lp = getLabelPoint(i, numAxes);
        return (
          <SvgText
            key={i}
            x={lp.x}
            y={lp.y}
            fontSize="10"
            fontWeight="700"
            fill="#475569"
            textAnchor="middle"
            alignmentBaseline="middle"
          >
            {labels[i]}
          </SvgText>
        );
      })}
    </Svg>
  );
};


const FixCard = ({
  number,
  subtitle,
}: {
  number: string;
  subtitle: string;
}) => (
  <View style={styles.fixCard}>
    <View style={styles.fixCardHeader}>
      <Text style={styles.fixNumber}>{number}</Text>
    </View>
    <Text style={styles.fixSubtitle}>{subtitle}</Text>
  </View>
);

const insightsData = [
  { text: 'High technical knowledge demonstrated in the recent simulation.' },
  { text: 'Good presence. Eye contact maintained with the camera consistently.' },
  { text: 'Tip: Slow down when explaining complex data points to ensure audience absorption.' },
  { text: 'Tip: Vary vocal tone for emphasis on key results or conclusions.' },
];



const HistoryTabContent = () => (
  <View style={styles.mainContent}>
    <Text style={styles.sectionTitle}>Quick Summary</Text>
    <QuickSummary />

    <Text style={styles.sectionTitle}>Session History Feed</Text>
    <HistoryItem title="Job Interview Practice" date="14, Jan" time="10:30 AM" progress={73} />
    <HistoryItem title="Story Telling Tale" date="14, Jan" time="10:30 AM" progress={85} />
    <HistoryItem title="Story Telling Tale" date="14, Jan" time="10:30 AM" progress={85} />

    <FillerTrendChart />
    <ConfidenceChart />
  </View>
);

const InsightsTabContent = () => (
  <View style={styles.mainContent}>
    <Text style={styles.sectionTitle}>Performance Radar</Text>
    <View style={styles.radarCard}>
      <RadarChart />
    </View>

    <Text style={styles.sectionTitle}>AI Coach's Top Fixes</Text>
    <FixCard number="Fix 1: Pace (Slow Down)" subtitle="Speak At 130 Wpm (Current 150+)." />
    <FixCard number="Fix 3:Presence (Smile More)" subtitle="Add Warmth To Pitches" />

    <Text style={styles.sectionTitle}>AI Insights</Text>
    <View style={styles.insightsList}>
      {insightsData.map((ins, i) => (
        <View key={i} style={styles.insightCard}>
          <View style={styles.checkCircle}><Text style={styles.checkIcon}>✓</Text></View>
          <Text style={styles.insightText}>{ins.text}</Text>
        </View>
      ))}
    </View>
  </View>
);


const GrowthTrackerScreen = ({ navigation }: { navigation: any }) => {
  const [activeTab, setActiveTab] = useState<'history' | 'insights'>('history');
  const { gradientColors } = useAppTheme();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />


      <LinearGradient
        colors={gradientColors as any}
        locations={[0, 0.45, 0.9]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.1, y: 0.8 }}
        style={StyleSheet.absoluteFill}
      />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        

        <View style={styles.topSection}>
          <View style={styles.headerRow}>
            <View style={{ width: 36 }} />
            <Text style={styles.headerTitle}>Growth Tracker</Text>
            <TouchableOpacity style={styles.calendarBtn}>
              <Text style={styles.calendarIcon}>📅</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.headerSub}>
            every session is a step closer to mastery. track your{'\n'}
            evolution and refine your voice.
          </Text>


          <View style={styles.tabRow}>
            <TouchableOpacity
              style={[
                styles.tabBtnBase, 
                activeTab === 'history' ? styles.tabBtnActiveBlack : styles.tabBtnInactiveCyan
              ]}
              onPress={() => setActiveTab('history')}
            >
              <Text style={[
                styles.tabBtnText, 
                activeTab === 'history' ? styles.tabBtnTextWhite : styles.tabBtnTextBlack
              ]}>
                History Session
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.tabBtnBase, 
                activeTab === 'insights' ? styles.tabBtnActiveBlack : styles.tabBtnInactiveCyan
              ]}
              onPress={() => setActiveTab('insights')}
            >
              <Text style={[
                styles.tabBtnText, 
                activeTab === 'insights' ? styles.tabBtnTextWhite : styles.tabBtnTextBlack
              ]}>
                Insights
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {activeTab === 'history' ? <HistoryTabContent /> : <InsightsTabContent />}
      </ScrollView>
    </View>
  );
};

export default GrowthTrackerScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    paddingBottom: 140,
  },
  topSection: {
    paddingTop: 60,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 34,
    fontWeight: '900',
    color: 'white',
    textAlign: 'center',
  },
  calendarBtn: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  calendarIcon: {
    fontSize: 24,
    color: 'white',
  },
  headerSub: {
    fontSize: 14,
    color: 'white',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 30,
    fontWeight: '500',
    opacity: 0.9,
  },
  tabRow: {
    flexDirection: 'row', width: '100%', justifyContent: 'center', gap: 12, marginBottom: 20,
  },
  tabBtnBase: {
    paddingHorizontal: 24, paddingVertical: 12, borderRadius: 25, minWidth: 150, alignItems: 'center', justifyContent: 'center',
  },
  tabBtnActiveBlack: {
    backgroundColor: 'black',
  },
  tabBtnInactiveCyan: {
    backgroundColor: 'white', borderWidth: 2, borderColor: '#22D3EE',
  },
  tabBtnText: {
    fontSize: 14, fontWeight: '700',
  },
  tabBtnTextWhite: {
    color: 'white',
  },
  tabBtnTextBlack: {
    color: 'black',
  },

  mainContent: {
    paddingHorizontal: 20, marginTop: 10,
  },
  sectionTitle: {
    fontSize: 18, fontWeight: '800', color: '#0F172A', marginBottom: 16, marginTop: 24,
  },

  // Quick Summary
  quickSummaryRow: {
    flexDirection: 'row', gap: 10, justifyContent: 'space-between',
  },
  summaryCard: {
    flex: 1, backgroundColor: '#E0F7FA', borderRadius: 12, padding: 12, minHeight: 80,
  },
  summaryCardHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8,
  },
  summaryCardTitle: {
    fontSize: 10, fontWeight: '700', color: '#64748B',
  },
  infoDot: {
    width: 14, height: 14, borderRadius: 7, backgroundColor: '#0062FF', opacity: 0.2,
  },
  summaryCardValue: {
    fontSize: 20, fontWeight: '800', color: '#0F172A',
  },
  summaryValueRow: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
  },
  trendIcon: {
    fontSize: 16,
  },

  // History Item
  historyCard: {
    backgroundColor: 'white', borderRadius: 16, padding: 12, marginBottom: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2,
  },
  historyItemMain: {
    flexDirection: 'row', alignItems: 'center',
  },
  thumbnailContainer: {
    width: 60, height: 60, borderRadius: 12, overflow: 'hidden', backgroundColor: '#F1F5F9',
  },
  thumbnail: {
    width: '100%', height: '100%',
  },
  historyInfo: {
    flex: 1, marginLeft: 12,
  },
  historyItemTitle: {
    fontSize: 14, fontWeight: '700', color: '#0F172A', marginBottom: 4,
  },
  dateTimeRow: {
    flexDirection: 'row', marginBottom: 6,
  },
  dateTimeLabel: {
    fontSize: 8, color: '#94A3B8',
  },
  dateTimeValue: {
    fontSize: 10, fontWeight: '700', color: '#0F172A',
  },
  statsRow: {
    flexDirection: 'row', flexWrap: 'wrap', gap: 8,
  },
  statMini: {
    fontSize: 8, color: '#64748B', fontWeight: '500',
  },
  progressCircleContainer: {
    marginLeft: 10,
  },

  // Filler Trend
  fillerTrendCard: {
    backgroundColor: '#E0F7FA', borderRadius: 16, padding: 20, marginTop: 24,
  },
  chartTitle: {
    fontSize: 16, fontWeight: '800', color: '#0F172A', marginBottom: 2,
  },
  chartSub: {
    fontSize: 12, color: '#64748B', marginBottom: 16,
  },
  trendChartContainer: {
    alignItems: 'center', marginVertical: 10,
  },
  chartLabelsRow: {
    flexDirection: 'row', width: '100%', justifyContent: 'space-between', paddingHorizontal: 10, marginTop: 10,
  },
  chartLabel: {
    fontSize: 10, color: '#94A3B8',
  },
  trendDesc: {
    fontSize: 12, color: '#64748B', marginTop: 16, lineHeight: 18,
  },

  // Confidence Chart
  confidenceCard: {
    backgroundColor: '#E0F7FA', borderRadius: 16, padding: 20, marginTop: 24, marginBottom: 20,
  },
  chartHeaderRow: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start',
  },
  filterIcon: {
    fontSize: 24, color: '#0F172A',
  },
  barChartContainer: {
    alignItems: 'center', marginVertical: 20,
  },
  rangeSelector: {
    flexDirection: 'row', justifyContent: 'space-between', backgroundColor: 'white', borderRadius: 20, padding: 4,
  },
  rangeBtn: {
    paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16,
  },
  rangeBtnActive: {
    backgroundColor: '#0062FF',
  },
  rangeText: {
    fontSize: 10, fontWeight: '600', color: '#64748B',
  },
  rangeTextActive: {
    color: 'white',
  },

  // Radar Card
  radarCard: {
    backgroundColor: 'white', borderRadius: 24, padding: 16, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 12, elevation: 3,
  },
  fixCard: {
    backgroundColor: 'white', borderRadius: 16, padding: 20, marginBottom: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.03, shadowRadius: 8, elevation: 2,
  },
  fixCardHeader: {
    marginBottom: 4,
  },
  fixNumber: {
    fontSize: 18, fontWeight: '700', color: '#0F172A',
  },
  fixSubtitle: {
    fontSize: 14, color: '#94A3B8', fontWeight: '500',
  },
  insightsList: {
    gap: 12,
  },
  insightCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#E0F7FA', borderRadius: 12, padding: 16, gap: 12,
  },
  checkCircle: {
    width: 20, height: 20, borderRadius: 10, backgroundColor: '#22D3EE', justifyContent: 'center', alignItems: 'center',
  },
  checkIcon: {
    color: 'white', fontSize: 12, fontWeight: 'bold',
  },
  insightText: {
    flex: 1, fontSize: 13, color: '#0F172A', fontWeight: '600', lineHeight: 18,
  },
});