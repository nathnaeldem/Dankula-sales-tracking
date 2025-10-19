import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AuthNavigator from './navigation/AuthNavigator';
import ManagerNavigator from './navigation/ManagerNavigator';
import SalesNavigator from './navigation/SalesNavigator';
import { View, ActivityIndicator } from 'react-native';

export default function RootLayout() {
  const [userRole, setUserRole] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkUserRole = async () => {
      try {
        const role = await AsyncStorage.getItem('userRole');
        setUserRole(role);
      } catch (error) {
        console.error('Failed to load user role.', error);
      } finally {
        setIsLoading(false);
      }
    };

    checkUserRole();
  }, []);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer independent={true}>
      {userRole === 'manager' ? (
        <ManagerNavigator />
      ) : userRole === 'sales' ? (
        <SalesNavigator />
      ) : (
        <AuthNavigator setUserRole={setUserRole} />
      )}
    </NavigationContainer>
  );
}
