import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  StatusBar,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useAppTheme } from '../../Context/ThemeContext';

const { width } = Dimensions.get('window');

const StatItem = ({ label, value, subLabel }: { label: string; value: string; subLabel: string }) => (
  <View style={styles.statItem}>
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statLabel}>{subLabel}</Text>
  </View>
);

const MenuItem = ({ icon, title, showArrow = true, onPress }: { icon: string; title: string; showArrow?: boolean; onPress?: () => void }) => (
  <TouchableOpacity style={styles.menuItem} onPress={onPress}>
    <View style={styles.menuItemLeft}>
      <View style={styles.menuIconContainer}>
        <Text style={styles.menuIcon}>{icon}</Text>
      </View>
      <Text style={styles.menuTitle}>{title}</Text>
    </View>
    {showArrow && <Text style={styles.arrowIcon}>›</Text>}
  </TouchableOpacity>
);

const ProfileScreen = () => {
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
        
 
        <View style={styles.header}>
          <Text style={styles.headerTitle}>My Profile</Text>
        </View>

      
        <View style={styles.profileInfo}>
          <View style={styles.avatarWrapper}>
            <View style={styles.avatarBorder}>
              <Image 
                source={{ uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop' }} 
                style={styles.avatar} 
              />
            </View>
            <View style={styles.editBadge}>
              <Text style={styles.editBadgeIcon}>✎</Text>
            </View>
          </View>
          <Text style={styles.profileName}>James Michael</Text>
          <Text style={styles.profileLevel}>🏆 Gold Speaker - Level 5</Text>
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Progress Summary Card</Text>
          <View style={styles.statsRow}>
            <StatItem value="85%" label="Avg. Score" subLabel="Avg. Score" />
            <StatItem value="42" label="Total Sessions" subLabel="Total Sessions" />
            <StatItem value="30%" label="Fewer Umm's" subLabel="Fewer Umm's" />
          </View>
        </View>

      
        <View style={styles.menuSection}>
          <MenuItem icon="⏲" title="Set Daily Goals" />
          <MenuItem icon="🔊" title="Voice Tone Preferences" />
 
          <TouchableOpacity style={styles.goProCard}>
            <LinearGradient
              colors={['#E0F2FE', '#BAE6FD']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.goProGradient}
            >
              <View style={styles.goProLeft}>
                <Text style={styles.lockIcon}>🔓</Text>
                <Text style={styles.goProTitle}>GO PRO</Text>
              </View>
              <View style={styles.unlockBadge}>
                <Text style={styles.unlockText}>UNLOCK ALL</Text>
              </View>
            </LinearGradient>
          </TouchableOpacity>

          <MenuItem icon="🎓" title="App Tutorial" showArrow={false} />
          <MenuItem icon="❓" title="Help & Support" showArrow={false} />
        </View>

       
        <TouchableOpacity style={styles.logoutBtn}>
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>

      </ScrollView>
    </View>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    paddingTop: 60,
    paddingHorizontal: 24,
    paddingBottom: 140,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  headerTitle: {
    fontSize: 34,
    fontWeight: '900',
    color: 'white',
  },
  profileInfo: {
    alignItems: 'center',
    marginBottom: 32,
  },
  avatarWrapper: {
    position: 'relative',
    marginBottom: 16,
  },
  avatarBorder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: '#22D3EE',
    padding: 4,
    backgroundColor: 'white',
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: 56,
  },
  editBadge: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#22D3EE',
    borderWidth: 2,
    borderColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },
  editBadgeIcon: {
    color: 'white',
    fontSize: 14,
  },
  profileName: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 4,
  },
  profileLevel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#3B82F6',
  },
  summaryCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 24,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 4,
    alignItems: 'center',
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 24,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 32,
    fontWeight: '900',
    color: '#0F172A',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: '#64748B',
    textAlign: 'center',
  },
  menuSection: {
    gap: 12,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  menuIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuIcon: {
    fontSize: 18,
  },
  menuTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
  },
  arrowIcon: {
    fontSize: 20,
    color: '#CBD5E1',
    fontWeight: '300',
  },
  goProCard: {
    borderRadius: 16,
    overflow: 'hidden',
    marginVertical: 4,
  },
  goProGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  goProLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  lockIcon: {
    fontSize: 20,
  },
  goProTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#0F172A',
  },
  unlockBadge: {
    backgroundColor: '#22D3EE',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  unlockText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  logoutBtn: {
    backgroundColor: 'black',
    borderRadius: 25,
    paddingVertical: 14,
    marginTop: 32,
    width: 140,
    alignSelf: 'center',
    alignItems: 'center',
  },
  logoutText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '700',
  },
});
