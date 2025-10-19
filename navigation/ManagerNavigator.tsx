import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import DashboardScreen from '../app/screens/DashboardScreen';

const Stack = createStackNavigator();

const ManagerNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Dashboard" component={DashboardScreen} />
    </Stack.Navigator>
  );
};

export default ManagerNavigator;
