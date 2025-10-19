import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const SalesScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sales Screen</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
  },
});

export default SalesScreen;
