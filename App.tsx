import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts, Montserrat_400Regular, Montserrat_600SemiBold } from '@expo-google-fonts/montserrat';
import { Poppins_400Regular, Poppins_600SemiBold } from '@expo-google-fonts/poppins';
import AppNavigator from './src/navigation/AppNavigator';
import { CartProvider } from './src/context/CartContext';
import { FavouritesProvider } from './src/context/FavouritesContext';

export default function App() {
  const [loaded] = useFonts({
    Montserrat_400Regular, Montserrat_600SemiBold,
    Poppins_400Regular, Poppins_600SemiBold,
  });
  if (!loaded) return null;
  return (
    <SafeAreaProvider>
      <CartProvider>
        <FavouritesProvider>
          <StatusBar style="dark" />
          <AppNavigator />
        </FavouritesProvider>
      </CartProvider>
    </SafeAreaProvider>
  );
}
