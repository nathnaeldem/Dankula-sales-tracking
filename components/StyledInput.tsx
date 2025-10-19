import React from 'react';
import { TextInput } from 'react-native';
import { styled } from 'nativewind';
import { COLORS } from '../constants/colors';

const StyledTextInput = styled(TextInput);

const StyledInput = (props) => {
  return (
    <StyledTextInput
      className="bg-surface border border-secondary/20 rounded-lg p-4 text-md text-text"
      placeholderTextColor={COLORS.secondary}
      {...props}
    />
  );
};

export default StyledInput;
