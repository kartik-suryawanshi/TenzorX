import { create } from 'zustand';
import { auth, db, ref, set as dbSet, get } from '../lib/firebase';

const useUserStore = create((set) => ({
  user: null,
  profile: null,
  loading: true,
  
  setUser: (user) => set({ user, loading: false }),
  
  fetchProfile: async (uid) => {
    try {
      const snapshot = await get(ref(db, `users/${uid}`));
      if (snapshot.exists()) {
        set({ profile: snapshot.val() });
      } else {
        // Create initial profile if it doesn't exist
        const initialProfile = {
            stage: 'Explorer',
            xp: 0,
            level: 1,
            shortlist: [],
            completedNodes: ['Profile'],
            createdAt: new Date().toISOString()
        };
        await dbSet(ref(db, `users/${uid}`), initialProfile);
        set({ profile: initialProfile });
      }
    } catch (error) {
      console.error("Error fetching profile:", error);
    }
  },

  updateProfile: async (uid, updates) => {
    try {
      await dbSet(ref(db, `users/${uid}`), { ...updates });
      set((state) => ({ profile: { ...state.profile, ...updates } }));
    } catch (error) {
      console.error("Error updating profile:", error);
    }
  },

  logout: async () => {
    await auth.signOut();
    set({ user: null, profile: null });
  }
}));

export default useUserStore;
