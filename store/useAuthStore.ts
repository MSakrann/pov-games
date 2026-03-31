import { Session } from '@supabase/supabase-js';
import { create } from 'zustand';
import { supabase } from '@/lib/supabase';

type AuthState = {
  initialized: boolean;
  session: Session | null;
  init: () => Promise<void>;
  signOut: () => Promise<void>;
};

export const useAuthStore = create<AuthState>((set) => ({
  initialized: false,
  session: null,
  init: async () => {
    const {
      data: { session },
    } = await supabase.auth.getSession();

    set({ session, initialized: true });

    supabase.auth.onAuthStateChange((_event, nextSession) => {
      set({ session: nextSession, initialized: true });
    });
  },
  signOut: async () => {
    await supabase.auth.signOut();
  },
}));
