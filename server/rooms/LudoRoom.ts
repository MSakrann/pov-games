import { Client, Room } from '@colyseus/core';

type Token = { id: string; position: number };
type LudoState = {
  board: { players: Record<string, Token[]> };
  currentPlayer: string;
  diceValue: number;
};

export class LudoRoom extends Room<LudoState> {
  maxClients = 4;
  private turnOrder: string[] = [];

  onCreate() {
    this.setState({
      board: { players: {} },
      currentPlayer: '',
      diceValue: 1,
    });

    this.onMessage('roll_dice', (client) => {
      if (client.sessionId !== this.state.currentPlayer) return;
      this.state.diceValue = Math.floor(Math.random() * 6) + 1;
      client.send('valid_moves', { diceValue: this.state.diceValue });
    });

    this.onMessage('move_token', (client, payload: { tokenId: string }) => {
      if (client.sessionId !== this.state.currentPlayer) return;
      const tokens = this.state.board.players[client.sessionId] ?? [];
      const token = tokens.find((t) => t.id === payload.tokenId);
      if (!token) return;
      token.position += this.state.diceValue;
      this.advanceTurn();
    });
  }

  onJoin(client: Client) {
    this.turnOrder.push(client.sessionId);
    this.state.board.players[client.sessionId] = [
      { id: `${client.sessionId}-1`, position: 0 },
      { id: `${client.sessionId}-2`, position: 0 },
      { id: `${client.sessionId}-3`, position: 0 },
      { id: `${client.sessionId}-4`, position: 0 },
    ];

    if (!this.state.currentPlayer) {
      this.state.currentPlayer = client.sessionId;
    }

    if (this.clients.length >= 2) {
      this.broadcast('game_start', { message: 'Ludo match ready!' });
    }
  }

  private advanceTurn() {
    const idx = this.turnOrder.indexOf(this.state.currentPlayer);
    const next = (idx + 1) % this.turnOrder.length;
    this.state.currentPlayer = this.turnOrder[next];
  }
}
