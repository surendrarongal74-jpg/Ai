import React from 'react';
import { StyleSheet, View, Text, Image, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { GradientBackground } from '../components/GradientBackground';
import { PremiumButton } from '../components/PremiumButton';
import { theme } from '../theme/theme';
import Animated, { FadeInUp, FadeInDown } from 'react-native-reanimated';

const { width } = Dimensions.get('window');

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <GradientBackground style={styles.container}>
      <View style={styles.content}>
        <Animated.View
          entering={FadeInUp.delay(200).duration(1000)}
          style={styles.imageContainer}
        >
          {/* Cloud/Heart Illustration Placeholder */}
          <View style={styles.illustration}>
            <View style={[styles.cloud, { top: 20, left: 40, width: 100, height: 60 }]} />
            <View style={[styles.cloud, { top: 60, right: 40, width: 120, height: 70 }]} />
            <Text style={styles.heart}>❤️</Text>
          </View>
        </Animated.View>

        <Animated.View
          entering={FadeInDown.delay(400).duration(1000)}
          style={styles.textContainer}
        >
          <Text style={styles.title}>Love Link</Text>
          <Text style={styles.subtitle}>
            Your private cloud for shared moments, emotional connection, and lasting memories.
          </Text>
        </Animated.View>

        <Animated.View
          entering={FadeInDown.delay(600).duration(1000)}
          style={styles.buttonContainer}
        >
          <PremiumButton
            title="Start Your Journey"
            onPress={() => router.push('/auth')}
          />
          <Text style={styles.footerText}>Designed for couples who care.</Text>
        </Animated.View>
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: theme.spacing.xl,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 100,
    paddingBottom: 60,
  },
  imageContainer: {
    width: width * 0.8,
    height: width * 0.8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  illustration: {
    width: '100%',
    height: '100%',
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cloud: {
    position: 'absolute',
    backgroundColor: '#FFF',
    borderRadius: 50,
    opacity: 0.6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  heart: {
    fontSize: 80,
  },
  textContainer: {
    alignItems: 'center',
  },
  title: {
    ...theme.typography.h1,
    color: theme.colors.primary,
    marginBottom: theme.spacing.md,
  },
  subtitle: {
    ...theme.typography.body,
    color: theme.colors.text.secondary,
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: theme.spacing.md,
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
  },
  footerText: {
    ...theme.typography.caption,
    marginTop: theme.spacing.lg,
    color: theme.colors.text.secondary,
  },
});
