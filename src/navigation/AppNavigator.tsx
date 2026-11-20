import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { useAuth } from '../context/AuthContext';
import TabNavigator from './TabNavigator';

import SplashScreen from '../screens/SplashScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import SignInScreen from '../screens/SignInScreen';
import SignUpScreen from '../screens/SignUpScreen';
import ProductDetailScreen from '../screens/ProductDetailScreen';
import OrderAcceptedScreen from '../screens/OrderAcceptedScreen';
import OrdersScreen from '../screens/OrdersScreen';
import AddressScreen from '../screens/AddressScreen';
import PaymentScreen from '../screens/PaymentScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import HelpScreen from '../screens/HelpScreen';

const Stack = createNativeStackNavigator();

const headerOptions = {
  headerShown: true,
  headerTintColor: '#1B1F5E',
  headerStyle: { backgroundColor: '#EEF1FB' },
  headerShadowVisible: false,
};

export default function AppNavigator() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {user ? (
          <>
            <Stack.Screen name="MainTabs" component={TabNavigator} />
            <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
            <Stack.Screen name="OrderAccepted" component={OrderAcceptedScreen} />
            <Stack.Screen name="Orders" component={OrdersScreen} options={{ ...headerOptions, title: 'Тапсырыстар' }} />
            <Stack.Screen name="Address" component={AddressScreen} options={{ ...headerOptions, title: 'Жеткізу мекенжайы' }} />
            <Stack.Screen name="Payment" component={PaymentScreen} options={{ ...headerOptions, title: 'Төлем тәсілі' }} />
            <Stack.Screen name="Notifications" component={NotificationsScreen} options={{ ...headerOptions, title: 'Хабарландырулар' }} />
            <Stack.Screen name="Help" component={HelpScreen} options={{ ...headerOptions, title: 'Көмек' }} />
          </>
        ) : (
          <>
            <Stack.Screen name="Splash" component={SplashScreen} />
            <Stack.Screen name="Onboarding" component={OnboardingScreen} />
            <Stack.Screen name="SignIn" component={SignInScreen} />
            <Stack.Screen name="SignUp" component={SignUpScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}