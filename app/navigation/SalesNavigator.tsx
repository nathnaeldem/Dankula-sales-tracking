import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import SalesScreen from '../screens/SalesScreen';
import SpendingScreen from '../screens/SpendingScreen';

const Stack = createStackNavigator();

const SalesNavigator = () => {
  return (
    <Stack.Navigator initialRouteName="Sales">
      <Stack.Screen name="Sales" component={SalesScreen} />
      <Stack.Screen name="Spending" component={SpendingScreen} />
    </Stack.Navigator>
  );
};

export default SalesNavigator;
