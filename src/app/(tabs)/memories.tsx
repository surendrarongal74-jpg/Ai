import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, FlatList, TouchableOpacity, Dimensions, Alert, TextInput, Modal } from 'react-native';
import { GradientBackground } from '../../components/GradientBackground';
import { theme } from '../../theme/theme';
import { useSpaceStore } from '../../store/useSpaceStore';
import { useAuthStore } from '../../store/useAuthStore';
import { subscribeToMemories, Memory, uploadMemoryImage, saveMemory } from '../../services/storageService';
import { Image } from 'expo-image';
import { Plus, Layout, X, Upload } from 'lucide-react-native';
import * as ImagePicker from 'expo-image-picker';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { GlassCard } from '../../components/GlassCard';
import { PremiumButton } from '../../components/PremiumButton';

const { width } = Dimensions.get('window');
const COLUMN_WIDTH = (width - 48) / 2;

export default function MemoriesScreen() {
  const [memories, setMemories] = useState<Memory[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [title, setTitle] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const { space } = useSpaceStore();
  const { user } = useAuthStore();

  useEffect(() => {
    if (!space?.id) return;
    const unsubscribe = subscribeToMemories(space.id, setMemories);
    return () => unsubscribe();
  }, [space?.id]);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.8,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
    }
  };

  const handleUpload = async () => {
    if (!selectedImage || !title.trim() || !user || !space?.id) {
      Alert.alert('Missing info', 'Please add a title and select an image.');
      return;
    }

    setUploading(true);
    try {
      const imageUrl = await uploadMemoryImage(selectedImage, space.id);
      await saveMemory(space.id, user.uid, title, imageUrl);
      setModalVisible(false);
      setTitle('');
      setSelectedImage(null);
    } catch (error) {
      Alert.alert('Upload failed', 'Something went wrong while saving your memory.');
    } finally {
      setUploading(false);
    }
  };

  const renderMemory = ({ item, index }: { item: Memory, index: number }) => (
    <Animated.View
      entering={FadeInUp.delay(index * 100)}
      style={styles.memoryItem}
    >
      <TouchableOpacity activeOpacity={0.9}>
        <Image
          source={item.imageUrl}
          style={styles.memoryImage}
          contentFit="cover"
          transition={500}
        />
        <View style={styles.memoryInfo}>
          <Text style={styles.memoryTitle} numberOfLines={1}>{item.title}</Text>
          <Text style={styles.memoryDate}>
            {item.createdAt?.toDate ? item.createdAt.toDate().toLocaleDateString() : 'Just now'}
          </Text>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );

  return (
    <GradientBackground>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Memories</Text>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => setModalVisible(true)}
          >
            <Plus color="#FFF" size={24} />
          </TouchableOpacity>
        </View>

        {memories.length === 0 ? (
          <View style={styles.emptyState}>
            <Layout size={64} color={theme.colors.text.secondary} opacity={0.3} />
            <Text style={styles.emptyText}>No memories yet. Start capturing your moments!</Text>
          </View>
        ) : (
          <FlatList
            data={memories}
            renderItem={renderMemory}
            keyExtractor={(item) => item.id!}
            numColumns={2}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        )}

        <Modal
          visible={modalVisible}
          animationType="slide"
          transparent={true}
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <GlassCard style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Add Memory</Text>
                <TouchableOpacity onPress={() => setModalVisible(false)}>
                  <X color={theme.colors.text.primary} size={24} />
                </TouchableOpacity>
              </View>

              <TouchableOpacity style={styles.imagePlaceholder} onPress={pickImage}>
                {selectedImage ? (
                  <Image source={selectedImage} style={styles.selectedImage} />
                ) : (
                  <View style={styles.imagePlaceholderContent}>
                    <Upload color={theme.colors.text.secondary} size={32} />
                    <Text style={styles.uploadText}>Select Photo</Text>
                  </View>
                )}
              </TouchableOpacity>

              <TextInput
                style={styles.modalInput}
                placeholder="Memory Title (e.g. Our First Trip)"
                value={title}
                onChangeText={setTitle}
                placeholderTextColor={theme.colors.text.secondary}
              />

              <PremiumButton
                title="Save Memory"
                onPress={handleUpload}
                loading={uploading}
                style={styles.modalButton}
              />
            </GlassCard>
          </View>
        </Modal>
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
  },
  title: {
    ...theme.typography.h1,
    color: theme.colors.text.primary,
  },
  addButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  listContent: {
    paddingHorizontal: theme.spacing.md,
    paddingBottom: 100,
  },
  memoryItem: {
    width: COLUMN_WIDTH,
    height: COLUMN_WIDTH * 1.3,
    margin: 8,
    borderRadius: theme.borderRadius.lg,
    overflow: 'hidden',
    backgroundColor: '#FFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  memoryImage: {
    width: '100%',
    height: '100%',
  },
  memoryInfo: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: theme.spacing.sm,
    backgroundColor: 'rgba(255,255,255,0.85)',
  },
  memoryTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.text.primary,
  },
  memoryDate: {
    fontSize: 10,
    color: theme.colors.text.secondary,
    marginTop: 2,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyText: {
    ...theme.typography.body,
    color: theme.colors.text.secondary,
    textAlign: 'center',
    marginTop: theme.spacing.md,
    lineHeight: 22,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    margin: 20,
    marginBottom: 40,
    padding: theme.spacing.lg,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  modalTitle: {
    ...theme.typography.h2,
    color: theme.colors.text.primary,
  },
  imagePlaceholder: {
    width: '100%',
    height: 200,
    backgroundColor: 'rgba(255,255,255,0.5)',
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: theme.colors.text.secondary,
    marginBottom: theme.spacing.lg,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imagePlaceholderContent: {
    alignItems: 'center',
  },
  selectedImage: {
    width: '100%',
    height: '100%',
  },
  uploadText: {
    ...theme.typography.caption,
    marginTop: theme.spacing.sm,
    color: theme.colors.text.secondary,
  },
  modalInput: {
    height: 56,
    backgroundColor: 'rgba(255,255,255,0.5)',
    borderRadius: theme.borderRadius.md,
    paddingHorizontal: theme.spacing.md,
    fontSize: 16,
    marginBottom: theme.spacing.lg,
    color: theme.colors.text.primary,
  },
  modalButton: {
    width: '100%',
  }
});
