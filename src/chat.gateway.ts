import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
    credentials: true,
  },
})
export class ChatGateway {
  @WebSocketServer()
  server: Server;

  handleConnection(client: Socket) {
    console.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    console.log(`Client disconnected: ${client.id}`);
  }

  @SubscribeMessage('message')
  handleMessage(
    @MessageBody() message: { username: string; text: string },
    @ConnectedSocket() client: Socket,
  ) {
    console.log('Emitting message:', {
      uaername: message.username,
      text: message.text,
      sentAt: new Date().toISOString(),
    });
    this.server.emit('message', {
      username: message.username,
      text: message.text,
      sentAt: new Date().toISOString(),
    });
  }
}
