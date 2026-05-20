import React, { useState } from 'react';
import { StyleSheet, View, Text, Alert, Share } from 'react-native';
import { useRouter } from 'expo-router';
import { GradientBackground } from '../components/GradientBackground';
import { PremiumButton } from '../components/PremiumButton';
import { GlassCard } from '../components/GlassCard';
import { theme } from '../theme/theme';
import { useAuthStore } from '../store/useAuthStore';
import { useSpaceStore } from '../store/useSpaceStore';
import { createSpace } from '../services/spaceService';
import { Copy, Share2 } from 'lucide-react-native';

export default function CreateSpaceScreen() {
  const [loading, setLoading] = useState(false);
  const { user } = useAuthStore();
  const { space, setSpace } = useSpaceStore();
  const router = useRouter();

  const handleCreate = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const newSpace = await createSpace(user.uid, user.displayName || 'Partner');
      setSpace(newSpace as any);
    } catch (error: any) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleShare = async () => {
    if (!space) return;
    try {
      await Share.share({
        message: `Join my private Love Link space! Use this code: ${space.code}`,
      });
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  return (
    <GradientBackground>
      <View style={styles.container}>
        <Text style={styles.title}>Create Your Space</Text>
        <Text style={styles.subtitle}>
          Create a private world for just the two of you.
        </Text>

        {!space ? (
          <GlassCard style={styles.card}>
            <Text style={styles.cardText}>
              Your space will be encrypted and completely private. You'll get a unique code to invite your partner.
            </Text>
            <PremiumButton
              title="Generate Space"
              onPress={handleCreate}
              loading={loading}
            />
          </GlassCard>
        ) : (
          <GlassCard style={styles.card}>
            <Text style={styles.codeLabel}>YOUR INVITE CODE</Text>
            <View style={styles.codeContainer}>
              <Text style={styles.codeText}>{space.code}</Text>
            </View>
            <Text style={styles.cardText}>
              Share this code with your partner. Once they join, your journey begins!
            </Text>
            <View style={styles.buttonRow}>
              <PremiumButton
                title="Share Code"
                variant="primary"
                onPress={handleShare}
                style={{ flex: 1 }}
              />
            </View>
            <PremiumButton
              title="Enter Space"
              variant="outline"
              onPress={() => router.replace('/(tabs)')}
              style={{ marginTop: theme.spacing.md }}
            />
          </GlassCard>
        )}

        {!space && (
          <PremiumButton
            title="Have a code? Join Space"
            variant="outline"
            onPress={() => router.push('/join-space')}
            style={styles.joinButton}
          />
        )}
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: {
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
    padding: theme.spacing.lg,
  },
  cardText: {
    ...theme.typography.body,
    color: theme.colors.text.secondary,
    textAlign: 'center',
    marginBottom: theme.spacing.lg,
  },
  codeLabel: {
    ...theme.typography.caption,
    color: theme.colors.text.secondary,
    textAlign: 'center',
    letterSpacing: 2,
    marginBottom: theme.spacing.sm,
  },
  codeContainer: {
    backgroundColor: 'rgba(142, 148, 242, 0.1)',
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.accent,
  },
  codeText: {
    fontSize: 36,
    fontWeight: '800',
    color: theme.colors.accent,
    letterSpacing: 8,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: theme.spacing.md,
  },
  joinButton: {
    marginTop: theme.spacing.xl,
  }
});
