import { Text, View } from 'react-native';

type Props = {
  opponentName?: string;
  timerText?: string;
};

export function GameHeader({ opponentName = 'Searching...', timerText = '--:--' }: Props) {
  return (
    <View style={{ padding: 12, borderBottomWidth: 1, borderColor: '#ddd', flexDirection: 'row', justifyContent: 'space-between' }}>
      <Text>Opponent: {opponentName}</Text>
      <Text>{timerText}</Text>
    </View>
  );
}
