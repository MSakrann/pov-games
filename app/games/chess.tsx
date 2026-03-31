import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { Room } from 'colyseus.js';
import Chessboard from 'react-native-chessboard';
import { useColyseus } from '@/hooks/useColyseus';
import { GameHeader } from '@/components/GameHeader';

type ChessState = {
  fen: string;
  turn: 'w' | 'b';
  status: 'waiting' | 'playing' | 'ended';
};

export default function ChessScreen() {
  const { joinQuickMatch } = useColyseus();
  const [room, setRoom] = useState<Room<ChessState> | null>(null);
  const [fen, setFen] = useState('start');
  const [status, setStatus] = useState<'waiting' | 'playing' | 'ended'>('waiting');

  useEffect(() => {
    let mounted = true;
    const connect = async () => {
      const r = await joinQuickMatch<ChessState>('chess');
      if (!mounted) return;
      setRoom(r);
      r.onStateChange((state) => {
        setFen(state.fen);
        setStatus(state.status);
      });
      r.onLeave(() => setStatus('ended'));
    };
    connect();
    return () => {
      mounted = false;
      room?.leave();
    };
  }, []);

  return (
    <View style={{ flex: 1 }}>
      <GameHeader opponentName="Chess Opponent" timerText={status} />
      <View style={{ padding: 12 }}>
        <Text style={{ marginBottom: 8 }}>Status: {status}</Text>
        <Chessboard
          fen={fen}
          onMove={(move) => {
            const payload = move as unknown as { from?: string; to?: string };
            if (payload.from && payload.to) {
              room?.send('move', { from: payload.from, to: payload.to });
            }
          }}
        />
      </View>
    </View>
  );
}
