import React, { useState } from 'react';
import { View, Text, SafeAreaView, TouchableOpacity } from 'react-native';
import StyledInput from '../../components/StyledInput';
import StyledButton from '../../components/StyledButton';
import { useNavigation } from '@react-navigation/native';

import { useAuth } from '../../context/AuthContext';

const RegistrationScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigation = useNavigation();
  const { register } = useAuth();

  const handleRegister = async () => {
    try {
      await register(email, password);
      navigation.navigate('Login'); // Navigate to login after successful registration
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="p-md flex-1 justify-center">
        <View className="items-center mb-lg">
          <Text className="text-2xl font-bold text-text">Create Account</Text>
          <Text className="text-secondary text-md">Join us to get started</Text>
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
        <StyledButton title="Register" onPress={handleRegister} />

        <View className="flex-row justify-center mt-lg">
          <Text className="text-secondary">Already have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text className="text-primary font-bold">Login</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default RegistrationScreen;
