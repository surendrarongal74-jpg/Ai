import { useEffect } from 'react';
import { Stack, useRouter, useSegments } from 'expo-router';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, db } from '../services/firebase';
import { useAuthStore } from '../store/useAuthStore';
import { useSpaceStore } from '../store/useSpaceStore';
import { doc, getDoc } from 'firebase/firestore';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function RootLayout() {
  const { user, setUser, setLoading, loading } = useAuthStore();
  const { setSpace } = useSpaceStore();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);

      if (firebaseUser) {
        try {
          const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
          if (userDoc.exists() && userDoc.data().spaceId) {
            const spaceDoc = await getDoc(doc(db, 'spaces', userDoc.data().spaceId));
            if (spaceDoc.exists()) {
              setSpace(spaceDoc.data() as any);
            }
          }
        } catch (error) {
          console.error("Error fetching user space:", error);
        }
      } else {
        setSpace(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    if (loading) return;

    const inAuthGroup = segments[0] === '(auth)';
    const inTabsGroup = segments[0] === '(tabs)';
    const isRoot = segments.length === 0 || segments[0] === 'index';
    const isSpaceSetup = segments[0] === 'create-space' || segments[0] === 'join-space';

    if (!user && !isRoot && segments[0] !== 'auth') {
      router.replace('/');
    } else if (user) {
      // User is logged in, check if they have a space
      const checkSpace = async () => {
        const userDoc = await getDoc(doc(db, 'users', user.uid));
        const hasSpace = userDoc.exists() && userDoc.data().spaceId;

        if (!hasSpace && !isSpaceSetup) {
          router.replace('/create-space');
        } else if (hasSpace && (isRoot || segments[0] === 'auth' || isSpaceSetup)) {
          router.replace('/(tabs)');
        }
      };
      checkSpace();
    }
  }, [user, segments, loading]);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="auth" />
        <Stack.Screen name="create-space" />
        <Stack.Screen name="join-space" />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
    </GestureHandlerRootView>
  );
}
