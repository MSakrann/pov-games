import { useMemo } from 'react';
import { Text, View } from 'react-native';
import { Client } from 'boardgame.io/react';
import { CheckersGame } from '@/server/checkers/CheckersGame';

type Cell = 0 | 1 | 2;

function CheckersBoard({ G, ctx, moves }: any) {
  const board: Cell[][] = G.board;
  const currentPiece = Number(ctx.currentPlayer) === 0 ? 1 : 2;
  return (
    <View style={{ padding: 12, gap: 6 }}>
      <Text>Turn: {ctx.currentPlayer}</Text>
      {board.map((row, r: number) => (
        <View key={r} style={{ flexDirection: 'row' }}>
          {row.map((cell, c: number) => (
            <View
              key={`${r}-${c}`}
              style={{
                width: 36,
                height: 36,
                borderWidth: 1,
                borderColor: '#444',
                backgroundColor: (r + c) % 2 === 0 ? '#eed' : '#753',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              onTouchEnd={() => {
                if (cell === currentPiece) {
                  moves.select?.(r, c);
                } else {
                  moves.moveSelected?.(r, c);
                }
              }}
            >
              <Text>{cell === 1 ? '●' : cell === 2 ? '○' : ''}</Text>
            </View>
          ))}
        </View>
      ))}
    </View>
  );
}

export default function CheckersScreen() {
  const App = useMemo(
    () =>
      Client({
        game: CheckersGame,
        board: CheckersBoard,
      }),
    []
  );

  return <App playerID="0" />;
}
