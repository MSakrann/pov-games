import { Button, Modal, Text, View } from 'react-native';

type Props = {
  visible: boolean;
  result: 'win' | 'loss' | 'draw';
  onRematch: () => void;
  onClose: () => void;
};

export function ResultModal({ visible, result, onRematch, onClose }: Props) {
  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#0007' }}>
        <View style={{ backgroundColor: 'white', padding: 20, borderRadius: 12, width: '80%', gap: 10 }}>
          <Text style={{ fontSize: 20, fontWeight: '700' }}>Result: {result.toUpperCase()}</Text>
          <Button title="Rematch" onPress={onRematch} />
          <Button title="Close" onPress={onClose} />
        </View>
      </View>
    </Modal>
  );
}
