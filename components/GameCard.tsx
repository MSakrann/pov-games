import { Pressable, Text, View } from 'react-native';

type Props = {
  title: string;
  subtitle: string;
  onPress: () => void;
};

export function GameCard({ title, subtitle, onPress }: Props) {
  return (
    <Pressable onPress={onPress}>
      <View style={{ borderWidth: 1, borderColor: '#ddd', borderRadius: 12, padding: 14, gap: 6 }}>
        <Text style={{ fontSize: 18, fontWeight: '700' }}>{title}</Text>
        <Text style={{ color: '#666' }}>{subtitle}</Text>
      </View>
    </Pressable>
  );
}
