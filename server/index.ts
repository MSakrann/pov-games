import http from 'http';
import cors from 'cors';
import express from 'express';
import { Server } from '@colyseus/core';
import { monitor } from '@colyseus/monitor';
import { WebSocketTransport } from '@colyseus/ws-transport';
import { ChessRoom } from './rooms/ChessRoom';
import { LudoRoom } from './rooms/LudoRoom';
import { Connect4Room } from './rooms/Connect4Room';
import { CheckersRoom } from './rooms/CheckersRoom';

const app = express();
app.use(cors());

const httpServer = http.createServer(app);
const gameServer = new Server({
  transport: new WebSocketTransport({
    server: httpServer,
  }),
});

gameServer.define('chess_room', ChessRoom);
gameServer.define('ludo_room', LudoRoom);
gameServer.define('connect4_room', Connect4Room);
gameServer.define('checkers_room', CheckersRoom);

app.use('/colyseus', monitor());

const port = Number(process.env.PORT ?? 3000);
gameServer.listen(port);
console.log(`Colyseus server listening on :${port}`);
