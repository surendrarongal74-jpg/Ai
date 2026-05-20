import {
  collection,
  addDoc,
  query,
  orderBy,
  limit,
  onSnapshot,
  serverTimestamp,
  doc,
  updateDoc,
  arrayUnion
} from 'firebase/firestore';
import { db } from './firebase';

export interface Message {
  id?: string;
  text: string;
  senderId: string;
  senderName: string;
  createdAt: any;
  reactions?: string[];
  type: 'text' | 'image' | 'voice';
  imageUrl?: string;
}

export const sendMessage = async (
  spaceId: string,
  senderId: string,
  senderName: string,
  text: string,
  type: 'text' | 'image' | 'voice' = 'text',
  imageUrl?: string
) => {
  const messageData = {
    text,
    senderId,
    senderName,
    createdAt: serverTimestamp(),
    type,
    imageUrl: imageUrl || null,
    reactions: []
  };

  await addDoc(collection(db, 'spaces', spaceId, 'messages'), messageData);
};

export const subscribeToMessages = (spaceId: string, callback: (messages: Message[]) => void) => {
  const q = query(
    collection(db, 'spaces', spaceId, 'messages'),
    orderBy('createdAt', 'desc'),
    limit(50)
  );

  return onSnapshot(q, (snapshot) => {
    const messages = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as Message));
    callback(messages);
  });
};

export const addReaction = async (spaceId: string, messageId: string, emoji: string) => {
  const messageRef = doc(db, 'spaces', spaceId, 'messages', messageId);
  await updateDoc(messageRef, {
    reactions: arrayUnion(emoji)
  });
};

export const updateTypingStatus = async (spaceId: string, userId: string, isTyping: boolean) => {
  const spaceRef = doc(db, 'spaces', spaceId);
  await updateDoc(spaceRef, {
    [`typing.${userId}`]: isTyping
  });
};
