import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';
import AuthNavigator from './AuthNavigator';
import ManagerNavigator from './ManagerNavigator';
import SalesNavigator from './SalesNavigator';
import { View, ActivityIndicator } from 'react-native';

const AppNavigator = () => {
  const { token, user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer independent={true}>
      {token && user?.role === 'manager' ? (
        <ManagerNavigator />
      ) : token && user?.role === 'sales' ? (
        <SalesNavigator />
      ) : (
        <AuthNavigator />
      )}
    </NavigationContainer>
  );
};

export default AppNavigator;
