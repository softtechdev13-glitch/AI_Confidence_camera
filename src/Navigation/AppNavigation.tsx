import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import UserNavigation from './UserNavigation';
import { ThemeProvider } from '../Context/ThemeContext';

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  return (
    <ThemeProvider>
      <NavigationContainer>
        <UserNavigation />
      </NavigationContainer>
    </ThemeProvider>
  );
};

export default AppNavigator;
