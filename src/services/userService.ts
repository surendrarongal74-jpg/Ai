import { doc, updateDoc, increment, getDoc, serverTimestamp } from 'firebase/firestore';
import { db } from './firebase';

export const performDailyCheckIn = async (spaceId: string, userId: string) => {
  const spaceRef = doc(db, 'spaces', spaceId);
  const spaceSnap = await getDoc(spaceRef);

  if (!spaceSnap.exists()) return;

  const spaceData = spaceSnap.data();
  const lastCheckIn = spaceData.lastCheckIn?.toDate();
  const now = new Date();

  // Basic streak logic: if last check-in was yesterday, increment.
  // If today, do nothing. If older, reset to 1.
  let newStreak = spaceData.streak || 0;

  if (!lastCheckIn) {
    newStreak = 1;
  } else {
    const diffTime = Math.abs(now.getTime() - lastCheckIn.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      newStreak += 1;
    } else if (diffDays > 1) {
      newStreak = 1;
    }
  }

  await updateDoc(spaceRef, {
    streak: newStreak,
    lastCheckIn: serverTimestamp(),
    [`lastCheckInUser.${userId}`]: serverTimestamp()
  });

  return newStreak;
};

export const updateUserProfile = async (userId: string, data: any) => {
  const userRef = doc(db, 'users', userId);
  await updateDoc(userRef, data);
};
