import { Injectable } from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';
import { Connection, ConnectionStates } from 'mongoose';

@Injectable()
export class HealthService {
  constructor(
    @InjectConnection() private readonly conn: Connection,
  ) { }

  db() {
    return {
      status: this.conn.readyState === ConnectionStates.connected ? 'UP' : 'DOWN',
      name: this.conn.name,
    };
  }
}
