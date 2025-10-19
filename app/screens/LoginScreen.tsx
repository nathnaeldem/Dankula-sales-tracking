import React, { useState } from 'react';
import { View, Text, SafeAreaView, TouchableOpacity } from 'react-native';
import StyledInput from '../../components/StyledInput';
import StyledButton from '../../components/StyledButton';
import { useNavigation } from '@react-navigation/native';

import { useAuth } from '../../context/AuthContext';

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigation = useNavigation();
  const { login } = useAuth();

  const handleLogin = async () => {
    try {
      await login(email, password);
    } catch (error) {
      // In a real app, you would show a more user-friendly error
      console.error(error);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="p-md flex-1 justify-center">
        <View className="items-center mb-lg">
          {/* Placeholder for a logo */}
          <View className="w-24 h-24 bg-primary rounded-full mb-sm" />
          <Text className="text-2xl font-bold text-text">Welcome Back</Text>
          <Text className="text-secondary text-md">Sign in to continue</Text>
        </View>

        <StyledInput
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <View className="h-md" />
        <StyledInput
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        <View className="h-lg" />
        <StyledButton title="Login" onPress={handleLogin} />

        <View className="flex-row justify-center mt-lg">
          <Text className="text-secondary">Don't have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Register')}>
            <Text className="text-primary font-bold">Register</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default LoginScreen;
