import { Room } from '@colyseus/core';

type Connect4State = {
  board: number[][];
  currentPlayer: number;
  winner: number | null;
};

const ROWS = 6;
const COLUMNS = 7;

export class Connect4Room extends Room<Connect4State> {
  maxClients = 2;

  onCreate() {
    this.setState({
      board: Array.from({ length: ROWS }, () => Array(COLUMNS).fill(0)),
      currentPlayer: 1,
      winner: null,
    });

    this.onMessage('drop_piece', (client, { column }: { column: number }) => {
      if (this.clients.length < 2 || this.state.winner || column < 0 || column >= COLUMNS) return;
      const playerNumber = this.clients[0]?.sessionId === client.sessionId ? 1 : 2;
      if (playerNumber !== this.state.currentPlayer) return;

      for (let row = ROWS - 1; row >= 0; row -= 1) {
        if (this.state.board[row][column] === 0) {
          this.state.board[row][column] = playerNumber;
          if (this.checkWin(row, column, playerNumber)) {
            this.state.winner = playerNumber;
          } else {
            this.state.currentPlayer = this.state.currentPlayer === 1 ? 2 : 1;
          }
          return;
        }
      }
    });
  }

  onJoin() {
    if (this.clients.length === 2) {
      this.broadcast('game_start', { message: 'Connect Four starting!' });
      this.lock();
    }
  }

  private checkWin(row: number, col: number, player: number) {
    const directions = [
      [0, 1],
      [1, 0],
      [1, 1],
      [1, -1],
    ];

    return directions.some(([dr, dc]) => this.countDirection(row, col, dr, dc, player) + this.countDirection(row, col, -dr, -dc, player) - 1 >= 4);
  }

  private countDirection(row: number, col: number, dr: number, dc: number, player: number) {
    let count = 0;
    let r = row;
    let c = col;
    while (r >= 0 && r < ROWS && c >= 0 && c < COLUMNS && this.state.board[r][c] === player) {
      count += 1;
      r += dr;
      c += dc;
    }
    return count;
  }
}
