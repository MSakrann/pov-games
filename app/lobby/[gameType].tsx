import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Button, Text, View } from 'react-native';
import { Room } from 'colyseus.js';
import { useColyseus } from '@/hooks/useColyseus';
import { MatchmakingModal } from '@/components/MatchmakingModal';

export default function MatchmakingScreen() {
  const { gameType } = useLocalSearchParams<{ gameType: 'chess' | 'ludo' | 'connect4' | 'checkers' }>();
  const { joinQuickMatch } = useColyseus();
  const [loading, setLoading] = useState(true);
  const [room, setRoom] = useState<Room | null>(null);

  const gameRoute = gameType === 'connect4' ? '/games/connect-four' : `/games/${gameType ?? 'chess'}`;

  useEffect(() => {
    let mounted = true;
    const run = async () => {
      if (!gameType || gameType === 'checkers') {
        setLoading(false);
        return;
      }
      const joined = await joinQuickMatch(gameType);
      if (!mounted) return;
      setRoom(joined);
      setLoading(false);
      joined.onMessage('game_start', () => {
        router.replace(gameRoute as never);
      });
    };
    run();
    return () => {
      mounted = false;
      room?.leave();
    };
  }, [gameType, gameRoute]);

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 10 }}>
      <MatchmakingModal visible={loading} gameType={gameType ?? 'unknown'} />
      <Text>Room: {room?.roomId ?? 'pending'}</Text>
      <Button title="Continue to game" onPress={() => router.replace(gameRoute as never)} />
    </View>
  );
}
