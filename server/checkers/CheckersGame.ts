import { Game } from 'boardgame.io';

type Cell = 0 | 1 | 2;
type CheckersState = {
  board: Cell[][];
  selected: [number, number] | null;
};

const createInitialBoard = (): Cell[][] => {
  const board: Cell[][] = Array.from({ length: 8 }, () => Array(8).fill(0));
  for (let r = 0; r < 3; r += 1) {
    for (let c = 0; c < 8; c += 1) {
      if ((r + c) % 2 === 1) board[r][c] = 2;
    }
  }
  for (let r = 5; r < 8; r += 1) {
    for (let c = 0; c < 8; c += 1) {
      if ((r + c) % 2 === 1) board[r][c] = 1;
    }
  }
  return board;
};

const hasCaptureForPiece = (board: Cell[][], row: number, col: number, piece: Cell) => {
  const enemy = piece === 1 ? 2 : 1;
  const dirs = piece === 1 ? [[-1, -1], [-1, 1]] : [[1, -1], [1, 1]];
  return dirs.some(([dr, dc]) => {
    const midR = row + dr;
    const midC = col + dc;
    const toR = row + dr * 2;
    const toC = col + dc * 2;
    if (toR < 0 || toR > 7 || toC < 0 || toC > 7) return false;
    return board[midR]?.[midC] === enemy && board[toR]?.[toC] === 0;
  });
};

const hasAnyCapture = (board: Cell[][], playerPiece: Cell) => {
  for (let r = 0; r < 8; r += 1) {
    for (let c = 0; c < 8; c += 1) {
      if (board[r][c] === playerPiece && hasCaptureForPiece(board, r, c, playerPiece)) {
        return true;
      }
    }
  }
  return false;
};

export const CheckersGame: Game<CheckersState> = {
  name: 'checkers',
  setup: () => ({
    board: createInitialBoard(),
    selected: null,
  }),
  turn: {
    order: {
      first: () => 0,
      next: ({ playOrderPos, ctx }) => ((playOrderPos as number) + 1) % ctx.numPlayers,
    },
  },
  moves: {
    select: ({ G, ctx }, row: number, col: number) => {
      const piece = G.board[row][col];
      const currentPiece = Number(ctx.currentPlayer) === 0 ? 1 : 2;
      if (piece !== currentPiece) return;
      G.selected = [row, col];
    },
    moveSelected: ({ G, ctx, events }, toRow: number, toCol: number) => {
      if (!G.selected) return;
      const [fromRow, fromCol] = G.selected;
      const piece = G.board[fromRow][fromCol];
      const dir = piece === 1 ? -1 : 1;
      const rowDelta = toRow - fromRow;
      if (G.board[toRow][toCol] !== 0) return;
      const colDelta = Math.abs(toCol - fromCol);
      const playerPiece = Number(ctx.currentPlayer) === 0 ? 1 : 2;
      const mustCapture = hasAnyCapture(G.board, playerPiece);

      const isSimpleMove = rowDelta === dir && colDelta === 1;
      const isCaptureMove = rowDelta === dir * 2 && colDelta === 2;

      if (mustCapture && !isCaptureMove) return;
      if (!isSimpleMove && !isCaptureMove) return;

      if (isCaptureMove) {
        const jumpedRow = fromRow + dir;
        const jumpedCol = fromCol + (toCol > fromCol ? 1 : -1);
        const enemy = piece === 1 ? 2 : 1;
        if (G.board[jumpedRow][jumpedCol] !== enemy) return;
        G.board[jumpedRow][jumpedCol] = 0;
      }

      G.board[toRow][toCol] = piece;
      G.board[fromRow][fromCol] = 0;
      G.selected = null;
      events?.endTurn();
    },
  },
};
