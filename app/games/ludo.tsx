import { useEffect, useState } from 'react';
import { Button, Text, View } from 'react-native';
import { Room } from 'colyseus.js';
import { useColyseus } from '@/hooks/useColyseus';
import { LudoBoard } from '@/components/LudoBoard';

type LudoState = {
  board: { players: Record<string, { id: string; position: number }[]> };
  currentPlayer: string;
  diceValue: number;
};

export default function LudoScreen() {
  const { joinQuickMatch } = useColyseus();
  const [room, setRoom] = useState<Room<LudoState> | null>(null);
  const [state, setState] = useState<LudoState>({
    board: { players: {} },
    currentPlayer: '',
    diceValue: 1,
  });

  useEffect(() => {
    let mounted = true;
    const connect = async () => {
      const r = await joinQuickMatch<LudoState>('ludo');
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
      <Text>Dice: {state.diceValue}</Text>
      <Button title="Roll Dice" onPress={() => room?.send('roll_dice')} />
      <LudoBoard players={state.board.players} onTokenPress={(tokenId) => room?.send('move_token', { tokenId })} />
    </View>
  );
}
