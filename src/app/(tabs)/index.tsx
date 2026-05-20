import React from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { GradientBackground } from '../../components/GradientBackground';
import { GlassCard } from '../../components/GlassCard';
import { theme } from '../../theme/theme';
import { useAuthStore } from '../../store/useAuthStore';
import { useSpaceStore } from '../../store/useSpaceStore';
import { Image } from 'expo-image';
import { Heart, Sparkles, Calendar, MessageSquare } from 'lucide-react-native';
import Animated, { FadeIn, FadeInRight, ScaleInCenter } from 'react-native-reanimated';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const { user } = useAuthStore();
  const { space } = useSpaceStore();

  const partnerName = space?.partnerId === user?.uid ? space?.creatorName : space?.partnerName;

  return (
    <GradientBackground>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good morning,</Text>
            <Text style={styles.name}>{user?.displayName || 'Love'}</Text>
          </View>
          <Animated.View entering={ScaleInCenter.delay(300)}>
            <Image
              source="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200"
              style={styles.avatar}
            />
          </Animated.View>
        </View>

        <Animated.View entering={FadeIn.delay(500)}>
          <GlassCard style={styles.statusCard}>
            <View style={styles.coupleRow}>
              <View style={styles.person}>
                <Image
                  source="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200"
                  style={styles.coupleAvatar}
                />
                <Text style={styles.avatarName}>You</Text>
              </View>
              <View style={styles.heartContainer}>
                <Heart fill={theme.colors.primary} color={theme.colors.primary} size={32} />
                <View style={styles.streakBadge}>
                  <Text style={styles.streakText}>{space?.streak || 0}d</Text>
                </View>
              </View>
              <View style={styles.person}>
                <View style={[styles.coupleAvatar, styles.placeholderAvatar]}>
                  <Text style={styles.avatarPlaceholderText}>
                    {partnerName ? partnerName[0] : '?'}
                  </Text>
                </View>
                <Text style={styles.avatarName}>{partnerName || 'Waiting...'}</Text>
              </View>
            </View>
            <Text style={styles.statusText}>
              {partnerName ? `Connected with ${partnerName}` : 'Waiting for partner to join...'}
            </Text>
          </GlassCard>
        </Animated.View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Daily Spark</Text>
          <Animated.View entering={FadeInRight.delay(700)}>
            <GlassCard style={styles.sparkCard}>
              <Sparkles color={theme.colors.accent} size={24} style={styles.sparkIcon} />
              <Text style={styles.sparkText}>
                "What's one thing your partner did this week that made you feel truly loved?"
              </Text>
              <TouchableOpacity style={styles.sparkAction}>
                <Text style={styles.sparkActionText}>Share answer</Text>
              </TouchableOpacity>
            </GlassCard>
          </Animated.View>
        </View>

        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.actionItem}>
            <View style={[styles.actionIcon, { backgroundColor: '#FFE3E8' }]}>
              <Heart color={theme.colors.primary} size={24} />
            </View>
            <Text style={styles.actionLabel}>Nudge</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionItem}>
            <View style={[styles.actionIcon, { backgroundColor: '#E0E1FF' }]}>
              <Calendar color={theme.colors.accent} size={24} />
            </View>
            <Text style={styles.actionLabel}>Date</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionItem}>
            <View style={[styles.actionIcon, { backgroundColor: '#D1FAE5' }]}>
              <MessageSquare color={theme.colors.success} size={24} />
            </View>
            <Text style={styles.actionLabel}>Note</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Memory of the Day</Text>
          <Animated.View entering={FadeIn.delay(900)}>
            <GlassCard style={styles.memoryCard}>
              <Image
                source="https://images.unsplash.com/photo-1516589174184-c68526673fdc?w=800"
                style={styles.memoryImage}
              />
              <View style={styles.memoryOverlay}>
                <Text style={styles.memoryTitle}>First Date</Text>
                <Text style={styles.memoryDate}>2 years ago today</Text>
              </View>
            </GlassCard>
          </Animated.View>
        </View>
      </ScrollView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: theme.spacing.lg,
    paddingTop: 60,
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.xl,
  },
  greeting: {
    ...theme.typography.caption,
    color: theme.colors.text.secondary,
  },
  name: {
    ...theme.typography.h2,
    color: theme.colors.text.primary,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#FFF',
  },
  statusCard: {
    padding: theme.spacing.lg,
    alignItems: 'center',
  },
  coupleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xl,
    marginBottom: theme.spacing.md,
  },
  person: {
    alignItems: 'center',
  },
  coupleAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 3,
    borderColor: '#FFF',
  },
  placeholderAvatar: {
    backgroundColor: theme.colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarPlaceholderText: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: '700',
  },
  avatarName: {
    ...theme.typography.caption,
    marginTop: theme.spacing.xs,
    color: theme.colors.text.primary,
  },
  heartContainer: {
    alignItems: 'center',
    position: 'relative',
  },
  streakBadge: {
    position: 'absolute',
    bottom: -10,
    backgroundColor: theme.colors.primary,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  streakText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: '700',
  },
  statusText: {
    ...theme.typography.caption,
    color: theme.colors.text.secondary,
  },
  section: {
    marginTop: theme.spacing.xl,
  },
  sectionTitle: {
    ...theme.typography.h2,
    fontSize: 18,
    marginBottom: theme.spacing.md,
    color: theme.colors.text.primary,
  },
  sparkCard: {
    padding: theme.spacing.lg,
    backgroundColor: 'rgba(142, 148, 242, 0.05)',
  },
  sparkIcon: {
    marginBottom: theme.spacing.sm,
  },
  sparkText: {
    ...theme.typography.body,
    fontStyle: 'italic',
    lineHeight: 24,
    color: theme.colors.text.primary,
  },
  sparkAction: {
    marginTop: theme.spacing.md,
    alignSelf: 'flex-start',
  },
  sparkActionText: {
    color: theme.colors.primary,
    fontWeight: '600',
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: theme.spacing.xl,
  },
  actionItem: {
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  actionIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  actionLabel: {
    ...theme.typography.caption,
    color: theme.colors.text.secondary,
  },
  memoryCard: {
    height: 200,
    padding: 0,
    overflow: 'hidden',
  },
  memoryImage: {
    width: '100%',
    height: '100%',
  },
  memoryOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: theme.spacing.md,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  memoryTitle: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 18,
  },
  memoryDate: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
  },
});
