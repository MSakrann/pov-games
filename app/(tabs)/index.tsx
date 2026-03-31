import { router } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';
import { GameCard } from '@/components/GameCard';

export default function LobbyScreen() {
  return (
    <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 24, fontWeight: '700' }}>Game Lobby</Text>
      <GameCard title="Chess" subtitle="Classic 1v1 strategy" onPress={() => router.push('/lobby/chess')} />
      <GameCard title="Ludo" subtitle="Race tokens to home" onPress={() => router.push('/lobby/ludo')} />
      <GameCard title="Connect Four" subtitle="Drop four in a row" onPress={() => router.push('/lobby/connect4')} />
      <GameCard title="Checkers" subtitle="Boardgame.io match" onPress={() => router.push('/lobby/checkers')} />
      <View style={{ height: 12 }} />
    </ScrollView>
  );
}
