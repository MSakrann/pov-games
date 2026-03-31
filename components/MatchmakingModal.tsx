import { ActivityIndicator, Modal, Text, View } from 'react-native';

type Props = {
  visible: boolean;
  gameType: string;
};

export function MatchmakingModal({ visible, gameType }: Props) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#0007' }}>
        <View style={{ backgroundColor: 'white', padding: 20, borderRadius: 12, gap: 10 }}>
          <Text style={{ fontWeight: '700' }}>Searching for opponent...</Text>
          <Text>Game: {gameType}</Text>
          <ActivityIndicator />
        </View>
      </View>
    </Modal>
  );
}
