import React, { useState } from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, ActivityIndicator, TextInput } from 'react-native';
import { GradientBackground } from '../../components/GradientBackground';
import { GlassCard } from '../../components/GlassCard';
import { theme } from '../../theme/theme';
import { getAIResponse } from '../../services/aiService';
import { Sparkles, Send, Heart, Coffee, Moon } from 'lucide-react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

export default function AIScreen() {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAsk = async (customPrompt?: string) => {
    const prompt = customPrompt || input;
    if (!prompt.trim()) return;

    setLoading(true);
    setResponse(null);
    try {
      const res = await getAIResponse(prompt);
      setResponse(res);
    } catch (error) {
      setResponse("I'm sorry, I couldn't process that right now.");
    } finally {
      setLoading(false);
      setInput('');
    }
  };

  const QuickPrompt = ({ title, icon: Icon, prompt }: any) => (
    <TouchableOpacity
      style={styles.quickPrompt}
      onPress={() => handleAsk(prompt)}
    >
      <Icon size={20} color={theme.colors.primary} />
      <Text style={styles.quickPromptText}>{title}</Text>
    </TouchableOpacity>
  );

  return (
    <GradientBackground>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Sparkles color={theme.colors.primary} size={32} />
          <Text style={styles.title}>AI Assistant</Text>
          <Text style={styles.subtitle}>Your relationship companion</Text>
        </View>

        <View style={styles.promptsRow}>
          <QuickPrompt
            title="Date Ideas"
            icon={Heart}
            prompt="Suggest 3 unique and romantic date ideas for this weekend."
          />
          <QuickPrompt
            title="Morning Nudge"
            icon={Coffee}
            prompt="Write a sweet, short morning message I can send to my partner."
          />
          <QuickPrompt
            title="Resolve Conflict"
            icon={Moon}
            prompt="We had a small argument about chores. How can I bring it up gently to resolve it?"
          />
        </View>

        <GlassCard style={styles.inputCard}>
          <TextInput
            style={styles.textInput}
            placeholder="Ask anything about your relationship..."
            value={input}
            onChangeText={setInput}
            multiline
            placeholderTextColor={theme.colors.text.secondary}
          />
          <TouchableOpacity
            style={[styles.sendButton, !input.trim() && styles.disabledButton]}
            onPress={() => handleAsk()}
            disabled={!input.trim() || loading}
          >
            {loading ? <ActivityIndicator color="#FFF" size="small" /> : <Send color="#FFF" size={20} />}
          </TouchableOpacity>
        </GlassCard>

        {response && (
          <Animated.View entering={FadeIn} style={styles.responseContainer}>
            <GlassCard style={styles.responseCard}>
              <Text style={styles.responseText}>{response}</Text>
            </GlassCard>
          </Animated.View>
        )}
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
    paddingBottom: 120,
  },
  header: {
    alignItems: 'center',
    marginBottom: theme.spacing.xl,
  },
  title: {
    ...theme.typography.h1,
    color: theme.colors.text.primary,
    marginTop: theme.spacing.sm,
  },
  subtitle: {
    ...theme.typography.body,
    color: theme.colors.text.secondary,
  },
  promptsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.xl,
  },
  quickPrompt: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.6)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.5)',
  },
  quickPromptText: {
    fontSize: 12,
    fontWeight: '600',
    color: theme.colors.text.primary,
  },
  inputCard: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: theme.spacing.sm,
    gap: theme.spacing.sm,
  },
  textInput: {
    flex: 1,
    minHeight: 44,
    maxHeight: 120,
    paddingTop: 10,
    paddingHorizontal: 12,
    color: theme.colors.text.primary,
    fontSize: 16,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  disabledButton: {
    opacity: 0.5,
  },
  responseContainer: {
    marginTop: theme.spacing.xl,
  },
  responseCard: {
    backgroundColor: 'rgba(142, 148, 242, 0.05)',
    padding: theme.spacing.lg,
  },
  responseText: {
    ...theme.typography.body,
    color: theme.colors.text.primary,
    lineHeight: 24,
  },
});
