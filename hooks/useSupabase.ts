import { supabase } from '@/lib/supabase';

export function useSupabase() {
  const signIn = async (email: string, password: string) =>
    supabase.auth.signInWithPassword({ email, password });

  const signUp = async (email: string, password: string, username: string) => {
    const result = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { username },
      },
    });
    return result;
  };

  return { supabase, signIn, signUp };
}
