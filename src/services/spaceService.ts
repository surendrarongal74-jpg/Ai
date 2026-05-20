import {
  collection,
  doc,
  setDoc,
  getDoc,
  query,
  where,
  getDocs,
  updateDoc,
  serverTimestamp
} from 'firebase/firestore';
import { db } from './firebase';

export const generateSpaceCode = () => {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
};

export const createSpace = async (userId: string, userName: string) => {
  const code = generateSpaceCode();
  const spaceId = doc(collection(db, 'spaces')).id;

  const spaceData = {
    id: spaceId,
    code,
    creatorId: userId,
    creatorName: userName,
    partnerId: null,
    partnerName: null,
    createdAt: serverTimestamp(),
    streak: 0,
    lastCheckIn: null,
  };

  await setDoc(doc(db, 'spaces', spaceId), spaceData);

  // Update user profile with spaceId
  await updateDoc(doc(db, 'users', userId), {
    spaceId,
    role: 'creator'
  });

  return spaceData;
};

export const joinSpace = async (userId: string, userName: string, code: string) => {
  const q = query(collection(db, 'spaces'), where('code', '==', code.toUpperCase()));
  const querySnapshot = await getDocs(q);

  if (querySnapshot.empty) {
    throw new Error('Invalid space code');
  }

  const spaceDoc = querySnapshot.docs[0];
  const spaceData = spaceDoc.data();

  if (spaceData.partnerId) {
    throw new Error('Space is already full');
  }

  await updateDoc(doc(db, 'spaces', spaceData.id), {
    partnerId: userId,
    partnerName: userName
  });

  await updateDoc(doc(db, 'users', userId), {
    spaceId: spaceData.id,
    role: 'partner'
  });

  return { ...spaceData, partnerId: userId, partnerName: userName };
};

export const getSpace = async (spaceId: string) => {
  const docRef = doc(db, 'spaces', spaceId);
  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    return docSnap.data();
  }
  return null;
};
