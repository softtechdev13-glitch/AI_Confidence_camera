import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const HistoryScreen = () => {
  const historyData = [
    { id: '1', date: 'Today, 10:30 AM', title: 'Job Interview Prep', score: '85%' },
    { id: '2', date: 'Yesterday, 04:15 PM', title: 'Daily Speech Practice', score: '78%' },
    { id: '3', date: '25 May, 09:00 AM', title: 'Presentation Skills', score: '92%' },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <LinearGradient
        colors={['#000', '#1a1a1a']}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Session History</Text>
      </LinearGradient>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {historyData.map((item) => (
          <TouchableOpacity key={item.id} style={styles.card}>
            <View>
              <Text style={styles.cardDate}>{item.date}</Text>
              <Text style={styles.cardTitle}>{item.title}</Text>
            </View>
            <View style={styles.scoreBadge}>
              <Text style={styles.scoreText}>{item.score}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

export default HistoryScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 24,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#fff',
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 120,
  },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#F8F8F8',
    borderRadius: 15,
    marginBottom: 16,
  },
  cardDate: {
    fontSize: 12,
    color: '#888',
    marginBottom: 4,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#000',
  },
  scoreBadge: {
    backgroundColor: '#0062FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  scoreText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 14,
  },
});
