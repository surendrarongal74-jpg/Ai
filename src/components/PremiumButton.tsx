import React from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  Text,
  TouchableOpacityProps,
  ActivityIndicator
} from 'react-native';
import { theme } from '../theme/theme';
import { LinearGradient } from 'expo-linear-gradient';

interface PremiumButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: 'primary' | 'secondary' | 'outline';
  loading?: boolean;
}

export const PremiumButton: React.FC<PremiumButtonProps> = ({
  title,
  variant = 'primary',
  loading = false,
  style,
  disabled,
  ...props
}) => {
  const isOutline = variant === 'outline';

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      disabled={disabled || loading}
      style={[
        styles.button,
        isOutline && styles.outlineButton,
        style,
        disabled && styles.disabled
      ]}
      {...props}
    >
      {!isOutline && (
        <LinearGradient
          colors={variant === 'primary' ? [theme.colors.primary, theme.colors.secondary] : [theme.colors.accent, '#A29BFE']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={StyleSheet.absoluteFill}
        />
      )}
      {loading ? (
        <ActivityIndicator color={isOutline ? theme.colors.primary : '#FFF'} />
      ) : (
        <Text style={[
          styles.text,
          isOutline && styles.outlineText
        ]}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    height: 56,
    borderRadius: theme.borderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
  },
  outlineButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: theme.colors.primary,
    elevation: 0,
    shadowOpacity: 0,
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFF',
    letterSpacing: 0.5,
  },
  outlineText: {
    color: theme.colors.primary,
  },
  disabled: {
    opacity: 0.6,
  },
});
