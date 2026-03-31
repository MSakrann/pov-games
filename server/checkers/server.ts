import { Server } from 'boardgame.io/server';
import { CheckersGame } from './CheckersGame';

const server = Server({
  games: [CheckersGame],
});

const port = Number(process.env.CHECKERS_PORT ?? 4000);
server.run(port, () => {
  console.log(`Boardgame.io checkers server listening on :${port}`);
});
