import { Room, Client } from '@colyseus/core';
import { Chess } from 'chess.js';

type ChessRoomState = {
  fen: string;
  turn: 'w' | 'b';
  status: 'waiting' | 'playing' | 'ended';
};

export class ChessRoom extends Room<ChessRoomState> {
  maxClients = 2;
  private chess = new Chess();

  onCreate() {
    this.setState({
      fen: this.chess.fen(),
      turn: 'w',
      status: 'waiting',
    });

    this.onMessage('move', (client, message: { from: string; to: string }) => {
      if (this.clients.length < 2 || this.state.status !== 'playing') return;
      const turnPlayer = this.state.turn === 'w' ? this.clients[0] : this.clients[1];
      if (client.sessionId !== turnPlayer?.sessionId) return;

      const move = this.chess.move({ from: message.from, to: message.to, promotion: 'q' });
      if (!move) return;

      this.state.fen = this.chess.fen();
      this.state.turn = this.chess.turn();

      if (this.chess.isGameOver()) {
        this.state.status = 'ended';
      }
    });
  }

  onJoin(client: Client) {
    const color = this.clients.length === 1 ? 'white' : 'black';
    client.send('assigned_color', { color });
    if (this.clients.length === 2) {
      this.state.status = 'playing';
      this.broadcast('game_start', { message: 'Game starting!' });
      this.lock();
    }
  }

  async onLeave(client: Client) {
    try {
      await this.allowReconnection(client, 30);
    } catch {
      this.state.status = 'ended';
      this.broadcast('opponent_left');
    }
  }
}
