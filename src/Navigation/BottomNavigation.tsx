import React from 'react';
import {
  StyleSheet,
  View,
  TouchableOpacity,
  Text,
  Image,
  Dimensions,
  Platform,
} from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { BlurView } from '@react-native-community/blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ICONS } from '../Constants/IMAGES';
import HomeScreen from '../Screens/UserScreen/HomeScreen';
import ProgressScreen from '../Screens/UserScreen/Progress';
import HistoryScreen from '../Screens/UserScreen/History';
import ProfileScreen from '../Screens/UserScreen/Profile';
import LinearGradient from 'react-native-linear-gradient';

const Tab = createBottomTabNavigator();
const { width } = Dimensions.get('window');


const PlaceholderScreen = ({ name }: { name: string }) => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#000' }}>
    <Text style={{ color: '#fff' }}>{name} Screen</Text>
  </View>
);

const CustomTabBar = ({ state, descriptors, navigation }: any) => {
  const insets = useSafeAreaInsets();
  const bottomInset = insets?.bottom ?? 20;

  return (
    <View style={[styles.tabBarContainer, { bottom: Platform.OS === 'ios' ? bottomInset + 10 : 30 }]}>
      <LinearGradient
        colors={['rgba(255, 255, 255, 0.85)', 'rgba(255, 255, 255, 0.45)']}
        style={[
          StyleSheet.absoluteFill,
          {
            borderRadius: 45, // Perfectly matches the 45 radius
            borderWidth: 1,
            borderColor: 'rgba(255, 255, 255, 0.4)',
          }
        ]}
      />
      {/* <BlurView
        style={StyleSheet.absoluteFill}
        blurType="dark"
        blurAmount={25}
        overlayColor="transparent"
      /> */}
      <View style={styles.tabBar}>
        {state.routes.map((route: any, index: number) => {
          const { options } = descriptors[route.key];
          const label = route.name;
          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          let icon;
          switch (route.name) {
            case 'HOME':
              icon = ICONS.home;
              break;
            case 'PROGRESS':
              icon = ICONS.progress;
              break;
            case 'HISTORY':
              icon = ICONS.history;
              break;
            case 'PROFILE':
              icon = ICONS.profile;
              break;
            default:
              icon = ICONS.home;
          }

          return (
            <TouchableOpacity
              key={index}
              onPress={onPress}
              style={[
                styles.tabItem,
                isFocused && styles.tabItemActive
              ]}
              activeOpacity={0.8}
            >
              <Image 
                source={icon} 
                style={[
                  styles.icon,
                  { tintColor: isFocused ? 'black' : '#555' }
                ]} 
                resizeMode="contain"
              />
              <Text style={[
                styles.label,
                { color: isFocused ? 'black' : '#555' }
              ]}>
                {label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const BottomNavigation = () => {
  return (
    <View style={{ flex: 1, backgroundColor: 'transparent' }}>
      <Tab.Navigator
        tabBar={(props) => <CustomTabBar {...props} />}
        screenOptions={{
          headerShown: false,
        }}
      >
        <Tab.Screen name="HOME" component={HomeScreen} />
        <Tab.Screen name="PROGRESS" component={ProgressScreen} />
        <Tab.Screen name="HISTORY" component={HistoryScreen} />
        <Tab.Screen name="PROFILE" component={ProfileScreen} />
      </Tab.Navigator>
    </View>
  );
};

export default BottomNavigation;

const styles = StyleSheet.create({
  tabBarContainer: {
    position: 'absolute',
    left: 15,
    right: 15,
    height: 85,
    borderRadius: 45,
    backgroundColor: 'transparent',
    elevation: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 15 },
    shadowOpacity: 0.15,
    shadowRadius: 25,
  },
  tabBar: {
    flexDirection: 'row',
    height: '100%',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 15,
    backgroundColor: 'transparent',
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 65,
    width: (width - 60) / 4.2,
    borderRadius: 25,
  },
  tabItemActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  icon: {
    width: 24,
    height: 24,
    marginBottom: 4,
  },
  label: {
    fontSize: 10,
    fontWeight: '800',
  },
});
