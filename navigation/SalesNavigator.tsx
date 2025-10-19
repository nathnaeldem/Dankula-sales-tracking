import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import SalesScreen from '../app/screens/SalesScreen';

const Stack = createStackNavigator();

const SalesNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Sales" component={SalesScreen} />
    </Stack.Navigator>
  );
};

export default SalesNavigator;
