import { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Room } from 'colyseus.js';
import { useColyseus } from '@/hooks/useColyseus';

type C4State = {
  board: number[][];
  currentPlayer: number;
  winner: number | null;
};

const columns = Array.from({ length: 7 }, (_, i) => i);

export default function ConnectFourScreen() {
  const { joinQuickMatch } = useColyseus();
  const [room, setRoom] = useState<Room<C4State> | null>(null);
  const [state, setState] = useState<C4State>({
    board: Array.from({ length: 6 }, () => Array(7).fill(0)),
    currentPlayer: 1,
    winner: null,
  });

  useEffect(() => {
    let mounted = true;
    const connect = async () => {
      const r = await joinQuickMatch<C4State>('connect4');
      if (!mounted) return;
      setRoom(r);
      r.onStateChange((next) => setState(next));
    };
    connect();
    return () => {
      mounted = false;
      room?.leave();
    };
  }, []);

  return (
    <View style={{ flex: 1, padding: 12, gap: 10 }}>
      <Text>Current player: {state.currentPlayer}</Text>
      <Text>Winner: {state.winner ?? 'None'}</Text>
      <View style={{ flexDirection: 'row', gap: 4 }}>
        {columns.map((column) => (
          <Pressable key={column} style={{ padding: 8, borderWidth: 1, borderColor: '#ccc' }} onPress={() => room?.send('drop_piece', { column })}>
            <Text>{column + 1}</Text>
          </Pressable>
        ))}
      </View>
      <View style={{ gap: 4 }}>
        {state.board.map((row, rIndex) => (
          <View key={rIndex} style={{ flexDirection: 'row', gap: 4 }}>
            {row.map((cell, cIndex) => (
              <View key={`${rIndex}-${cIndex}`} style={{ width: 40, height: 40, borderRadius: 20, borderWidth: 1, borderColor: '#999', backgroundColor: cell === 1 ? '#ff3b30' : cell === 2 ? '#ffcc00' : '#fff' }} />
            ))}
          </View>
        ))}
      </View>
    </View>
  );
}
