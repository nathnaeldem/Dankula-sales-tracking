import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import DashboardScreen from '../screens/DashboardScreen';
import SalesScreen from '../screens/SalesScreen';
import SpendingScreen from '../screens/SpendingScreen';
import ProductManagementScreen from '../screens/ProductManagementScreen';
import AddProductScreen from '../screens/AddProductScreen';

const Stack = createStackNavigator();

const ManagerNavigator = () => {
  return (
    <Stack.Navigator initialRouteName="Dashboard">
      <Stack.Screen name="Dashboard" component={DashboardScreen} />
      <Stack.Screen name="Sales" component={SalesScreen} />
      <Stack.Screen name="Spending" component={SpendingScreen} />
      <Stack.Screen name="ProductManagement" component={ProductManagementScreen} />
      <Stack.Screen name="AddProduct" component={AddProductScreen} />
    </Stack.Navigator>
  );
};

export default ManagerNavigator;
