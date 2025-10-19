import React from 'react';
import { AuthProvider } from '../context/AuthContext';
import AppNavigator from '../navigation/AppNavigator'; // We will create this next

export default function RootLayout() {
  return (
    <AuthProvider>
      <AppNavigator />
    </AuthProvider>
  );
}
