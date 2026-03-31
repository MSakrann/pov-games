import { Pressable, Text, View } from 'react-native';

type Token = { id: string; position: number };
type Props = {
  players: Record<string, Token[]>;
  onTokenPress: (tokenId: string) => void;
};

export function LudoBoard({ players, onTokenPress }: Props) {
  return (
    <View style={{ padding: 12, gap: 8 }}>
      <Text style={{ fontSize: 20, fontWeight: '700' }}>Ludo Board (simplified)</Text>
      {Object.entries(players).map(([playerId, tokens]) => (
        <View key={playerId} style={{ borderWidth: 1, borderColor: '#ddd', padding: 10, borderRadius: 8, gap: 6 }}>
          <Text>{playerId}</Text>
          <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
            {tokens.map((token) => (
              <Pressable key={token.id} onPress={() => onTokenPress(token.id)} style={{ padding: 8, borderWidth: 1, borderColor: '#ccc', borderRadius: 6 }}>
                <Text>{token.id} @ {token.position}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      ))}
    </View>
  );
}
