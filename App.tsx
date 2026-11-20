import React from 'react';
import AppNavigator from './src/navigation/AppNavigator';
import { AuthProvider } from './src/context/AuthContext';
import { CartProvider } from './src/context/CartContext';
import { FavouritesProvider } from './src/context/FavouritesContext';

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <FavouritesProvider>
          <AppNavigator />
        </FavouritesProvider>
      </CartProvider>
    </AuthProvider>
  );
}