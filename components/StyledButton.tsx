import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { styled } from 'nativewind';

const StyledButtonContainer = styled(TouchableOpacity);
const StyledButtonText = styled(Text);

const StyledButton = ({ title, onPress, variant = 'primary' }) => {
  const containerClasses = `
    py-3 px-6 rounded-lg shadow-md items-center justify-center
    ${variant === 'primary' ? 'bg-primary' : 'bg-secondary'}
  `;
  const textClasses = 'text-white font-bold text-md';

  return (
    <StyledButtonContainer className={containerClasses} onPress={onPress}>
      <StyledButtonText className={textClasses}>{title}</StyledButtonText>
    </StyledButtonContainer>
  );
};

export default StyledButton;
