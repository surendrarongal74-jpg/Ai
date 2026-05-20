import React from 'react';
import { StyleSheet, View, ViewProps, Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import { theme } from '../theme/theme';

interface GlassCardProps extends ViewProps {
  intensity?: number;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  style,
  intensity = 40,
  ...props
}) => {
  return (
    <View style={[styles.outerContainer, style]}>
      <BlurView
        intensity={intensity}
        tint="light"
        style={styles.blur}
      >
        <View style={[styles.innerContainer, props.style]}>
          {children}
        </View>
      </BlurView>
    </View>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    borderRadius: theme.borderRadius.lg,
    overflow: 'hidden',
    backgroundColor: Platform.OS === 'android' ? 'rgba(255, 255, 255, 0.8)' : 'transparent',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    ...theme.glass,
  },
  blur: {
    flex: 1,
  },
  innerContainer: {
    padding: theme.spacing.md,
  },
});
