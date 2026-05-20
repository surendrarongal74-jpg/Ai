import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  Alert
} from 'react-native';
import { GradientBackground } from '../../components/GradientBackground';
import { theme } from '../../theme/theme';
import { useAuthStore } from '../../store/useAuthStore';
import { useSpaceStore } from '../../store/useSpaceStore';
import { sendMessage, subscribeToMessages, Message } from '../../services/chatService';
import { uploadMemoryImage } from '../../services/storageService';
import { Send, Image as ImageIcon, Mic, X } from 'lucide-react-native';
import { BlurView } from 'expo-blur';
import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { Audio } from 'expo-av';
import Animated, { FadeIn, SlideInRight, SlideInLeft } from 'react-native-reanimated';

export default function ChatScreen() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [sending, setSending] = useState(false);
  const [recording, setRecording] = useState<Audio.Recording | null>(null);

  const { user } = useAuthStore();
  const { space } = useSpaceStore();
  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    if (!space?.id) return;

    const unsubscribe = subscribeToMessages(space.id, (newMessages) => {
      setMessages(newMessages);
    });

    return () => unsubscribe();
  }, [space?.id]);

  const handleSend = async (type: 'text' | 'image' | 'voice' = 'text', content?: string) => {
    if ((type === 'text' && !inputText.trim()) || !user || !space?.id) return;

    setSending(true);
    try {
      if (type === 'text') {
        await sendMessage(space.id, user.uid, user.displayName || 'Me', inputText.trim(), 'text');
        setInputText('');
      } else if (type === 'image' && content) {
        const imageUrl = await uploadMemoryImage(content, space.id);
        await sendMessage(space.id, user.uid, user.displayName || 'Me', 'Sent a photo', 'image', imageUrl);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to send message');
    } finally {
      setSending(false);
    }
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.7,
    });

    if (!result.canceled) {
      handleSend('image', result.assets[0].uri);
    }
  };

  const renderMessage = ({ item }: { item: Message }) => {
    const isMe = item.senderId === user?.uid;

    return (
      <Animated.View
        entering={isMe ? SlideInRight : SlideInLeft}
        style={[
          styles.messageWrapper,
          isMe ? styles.myMessageWrapper : styles.partnerMessageWrapper
        ]}
      >
        <View style={[
          styles.messageBubble,
          isMe ? styles.myBubble : styles.partnerBubble
        ]}>
          {item.type === 'image' ? (
            <Image source={item.imageUrl} style={styles.messageImage} contentFit="cover" />
          ) : (
            <Text style={[
              styles.messageText,
              isMe ? styles.myMessageText : styles.partnerMessageText
            ]}>
              {item.text}
            </Text>
          )}
        </View>
        <Text style={styles.timestamp}>
          {item.createdAt?.toDate ? item.createdAt.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Sending...'}
        </Text>
      </Animated.View>
    );
  };

  return (
    <GradientBackground>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
        style={styles.container}
      >
        <View style={styles.header}>
          <BlurView intensity={60} tint="light" style={StyleSheet.absoluteFill} />
          <Text style={styles.headerTitle}>Our Space</Text>
          <View style={styles.statusDot} />
        </View>

        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={(item) => item.id || Math.random().toString()}
          contentContainerStyle={styles.messageList}
          inverted
          showsVerticalScrollIndicator={false}
        />

        <BlurView intensity={80} tint="light" style={styles.inputContainer}>
          <TouchableOpacity style={styles.iconButton} onPress={pickImage} disabled={sending}>
            <ImageIcon color={theme.colors.text.secondary} size={24} />
          </TouchableOpacity>
          <TextInput
            style={styles.input}
            placeholder="Type a message..."
            value={inputText}
            onChangeText={setInputText}
            multiline
            placeholderTextColor={theme.colors.text.secondary}
            disabled={sending}
          />
          {inputText.trim() ? (
            <TouchableOpacity
              style={[styles.sendButton, sending && { opacity: 0.5 }]}
              onPress={() => handleSend('text')}
              disabled={sending}
            >
              <Send color="#FFF" size={20} />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.iconButton}>
              <Mic color={theme.colors.text.secondary} size={24} />
            </TouchableOpacity>
          )}
        </BlurView>
      </KeyboardAvoidingView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 40,
    zIndex: 10,
  },
  headerTitle: {
    ...theme.typography.h2,
    fontSize: 18,
    color: theme.colors.text.primary,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.success,
    marginTop: 4,
  },
  messageList: {
    paddingHorizontal: theme.spacing.md,
    paddingBottom: theme.spacing.md,
  },
  messageWrapper: {
    marginBottom: theme.spacing.md,
    maxWidth: '80%',
  },
  myMessageWrapper: {
    alignSelf: 'flex-end',
    alignItems: 'flex-end',
  },
  partnerMessageWrapper: {
    alignSelf: 'flex-start',
    alignItems: 'flex-start',
  },
  messageBubble: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 1,
  },
  myBubble: {
    backgroundColor: theme.colors.primary,
    borderBottomRightRadius: 4,
  },
  partnerBubble: {
    backgroundColor: '#FFF',
    borderBottomLeftRadius: 4,
  },
  messageText: {
    fontSize: 16,
    lineHeight: 22,
  },
  myMessageText: {
    color: '#FFF',
  },
  partnerMessageText: {
    color: theme.colors.text.primary,
  },
  messageImage: {
    width: 200,
    height: 200,
    borderRadius: 12,
  },
  timestamp: {
    fontSize: 10,
    color: theme.colors.text.secondary,
    marginTop: 4,
    paddingHorizontal: 4,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    paddingBottom: Platform.OS === 'ios' ? 30 : theme.spacing.sm,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.3)',
  },
  input: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.5)',
    borderRadius: 25,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: 10,
    marginHorizontal: theme.spacing.sm,
    maxHeight: 100,
    fontSize: 16,
    color: theme.colors.text.primary,
  },
  iconButton: {
    padding: 8,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
