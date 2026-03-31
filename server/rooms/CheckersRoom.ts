import { Room } from '@colyseus/core';

type CheckersState = {
  status: 'waiting' | 'playing' | 'ended';
  currentPlayer: number;
};

export class CheckersRoom extends Room<CheckersState> {
  maxClients = 2;

  onCreate() {
    this.setState({
      status: 'waiting',
      currentPlayer: 0,
    });
  }

  onJoin() {
    if (this.clients.length === 2) {
      this.state.status = 'playing';
      this.broadcast('game_start', { message: 'Checkers room ready' });
      this.lock();
    }
  }
}
