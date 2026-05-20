import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { collection, addDoc, serverTimestamp, query, orderBy, onSnapshot } from 'firebase/firestore';
import { storage, db } from './firebase';

export interface Memory {
  id?: string;
  title: string;
  description?: string;
  imageUrl: string;
  createdAt: any;
  userId: string;
}

export const uploadMemoryImage = async (uri: string, spaceId: string) => {
  const response = await fetch(uri);
  const blob = await response.blob();
  const filename = `memories/${spaceId}/${Date.now()}.jpg`;
  const storageRef = ref(storage, filename);

  await uploadBytes(storageRef, blob);
  return getDownloadURL(storageRef);
};

export const saveMemory = async (
  spaceId: string,
  userId: string,
  title: string,
  imageUrl: string,
  description?: string
) => {
  await addDoc(collection(db, 'spaces', spaceId, 'memories'), {
    title,
    description: description || '',
    imageUrl,
    userId,
    createdAt: serverTimestamp()
  });
};

export const subscribeToMemories = (spaceId: string, callback: (memories: Memory[]) => void) => {
  const q = query(
    collection(db, 'spaces', spaceId, 'memories'),
    orderBy('createdAt', 'desc')
  );

  return onSnapshot(q, (snapshot) => {
    const memories = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as Memory));
    callback(memories);
  });
};
