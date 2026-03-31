import { useEffect, useState } from 'react';
import { Button, ScrollView, Text, View } from 'react-native';
import { supabase } from '@/lib/supabase';
import { useAuthStore } from '@/store/useAuthStore';

type EloRow = { game_type: string; rating: number };

export default function ProfileScreen() {
  const { session, signOut } = useAuthStore();
  const [elo, setElo] = useState<EloRow[]>([]);

  useEffect(() => {
    const load = async () => {
      if (!session?.user.id) return;
      const { data } = await supabase.from('elo_ratings').select('game_type,rating').eq('player_id', session.user.id);
      setElo((data as EloRow[]) ?? []);
    };
    load();
  }, [session?.user.id]);

  return (
    <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 24, fontWeight: '700' }}>Profile</Text>
      <Text>User: {session?.user.email ?? 'Guest'}</Text>
      <Text style={{ fontWeight: '700' }}>Ratings</Text>
      {elo.length ? elo.map((row) => <Text key={row.game_type}>{row.game_type}: {row.rating}</Text>) : <Text>No ratings yet.</Text>}
      <View style={{ marginTop: 10 }}>
        <Button title="Sign out" onPress={signOut} />
      </View>
    </ScrollView>
  );
}
