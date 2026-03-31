import { Room } from 'colyseus.js';
import { colyseusClient } from '@/lib/colyseus';

export type GameType = 'chess' | 'ludo' | 'connect4' | 'checkers';

const ROOM_MAP: Record<GameType, string> = {
  chess: 'chess_room',
  ludo: 'ludo_room',
  connect4: 'connect4_room',
  checkers: 'checkers_room',
};

export function useColyseus() {
  const joinQuickMatch = async <T>(gameType: GameType, options: Record<string, unknown> = {}) => {
    return colyseusClient.joinOrCreate<T>(ROOM_MAP[gameType], options);
  };

  const createPrivateRoom = async <T>(gameType: GameType, options: Record<string, unknown> = {}) => {
    return colyseusClient.create<T>(ROOM_MAP[gameType], { ...options, private: true });
  };

  const joinByRoomId = async <T>(roomId: string, options: Record<string, unknown> = {}) => {
    return colyseusClient.joinById<T>(roomId, options);
  };

  const leaveRoom = async (room?: Room) => {
    if (room) {
      await room.leave();
    }
  };

  return { joinQuickMatch, createPrivateRoom, joinByRoomId, leaveRoom };
}
