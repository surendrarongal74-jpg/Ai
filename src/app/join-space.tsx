import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, Alert, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { GradientBackground } from '../components/GradientBackground';
import { PremiumButton } from '../components/PremiumButton';
import { GlassCard } from '../components/GlassCard';
import { theme } from '../theme/theme';
import { useAuthStore } from '../store/useAuthStore';
import { useSpaceStore } from '../store/useSpaceStore';
import { joinSpace } from '../services/spaceService';
import { ArrowLeft } from 'lucide-react-native';

export default function JoinSpaceScreen() {
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const { user } = useAuthStore();
  const { setSpace } = useSpaceStore();
  const router = useRouter();

  const handleJoin = async () => {
    if (!user || !code) {
      Alert.alert('Error', 'Please enter a valid code');
      return;
    }

    setLoading(true);
    try {
      const spaceData = await joinSpace(user.uid, user.displayName || 'Partner', code);
      setSpace(spaceData as any);
      router.replace('/(tabs)');
    } catch (error: any) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <GradientBackground>
      <View style={styles.container}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft color={theme.colors.text.primary} size={24} />
        </TouchableOpacity>

        <View style={styles.content}>
          <Text style={styles.title}>Join a Space</Text>
          <Text style={styles.subtitle}>
            Enter the invitation code shared by your partner.
          </Text>

          <GlassCard style={styles.card}>
            <TextInput
              style={styles.input}
              placeholder="ENTER CODE"
              value={code}
              onChangeText={(text) => setCode(text.toUpperCase())}
              autoCapitalize="characters"
              placeholderTextColor={theme.colors.text.secondary}
              maxLength={6}
            />
            <PremiumButton
              title="Connect Now"
              onPress={handleJoin}
              loading={loading}
              style={styles.button}
            />
          </GlassCard>
        </View>
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backButton: {
    marginTop: 60,
    marginLeft: 24,
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    padding: theme.spacing.xl,
    justifyContent: 'center',
  },
  title: {
    ...theme.typography.h1,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.sm,
  },
  subtitle: {
    ...theme.typography.body,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing.xxl,
  },
  card: {
    gap: theme.spacing.md,
  },
  input: {
    height: 80,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: theme.borderRadius.md,
    textAlign: 'center',
    fontSize: 32,
    fontWeight: '800',
    color: theme.colors.accent,
    letterSpacing: 4,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },
  button: {
    marginTop: theme.spacing.sm,
  },
});
