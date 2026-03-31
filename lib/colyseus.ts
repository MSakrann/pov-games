import AsyncStorage from '@react-native-async-storage/async-storage';
import { Buffer } from 'buffer';
import { Client } from 'colyseus.js';

global.Buffer = Buffer;
(global as any).window = (global as any).window ?? {};
(global as any).window.localStorage = AsyncStorage;

export const colyseusClient = new Client(
  process.env.EXPO_PUBLIC_COLYSEUS_URL ?? 'ws://localhost:3000'
);
