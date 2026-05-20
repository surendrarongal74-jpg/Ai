import { create } from 'zustand';

interface Space {
  id: string;
  code: string;
  partnerId: string | null;
  partnerName: string | null;
  createdAt: any;
  streak: number;
  lastCheckIn: any;
}

interface SpaceState {
  space: Space | null;
  loading: boolean;
  setSpace: (space: Space | null) => void;
  setLoading: (loading: boolean) => void;
}

export const useSpaceStore = create<SpaceState>((set) => ({
  space: null,
  loading: true,
  setSpace: (space) => set({ space }),
  setLoading: (loading) => set({ loading }),
}));
