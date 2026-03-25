import { ConflictException, Injectable } from "@nestjs/common";
import { DataSource } from 'typeorm';
import { Ticket } from "./models/ticket.entity";

@Injectable()
export class TicketsService {
  constructor(private dataSource: DataSource) {}

  async createBooking(seatId: number, userId: number) {
    return await this.dataSource.transaction(async (manager) => {
      try {
        const newTicket = manager.create(Ticket, {
          seatId,
          userId,
        });

        return await manager.save(newTicket);
      } catch (error) {
        if (error.code === '23505') {
          throw new ConflictException('Seat already taken');
        }
        throw error;
      }
    });
  }
}
