import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, Unique } from "typeorm";

export enum TicketStatus {
  RESERVED = 'reserved',
}

@Entity()
@Unique(['seatId']) 
export class Ticket {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  seatId: number;

  @Column()
  userId: number;

  @Column({ default: TicketStatus.RESERVED })
  status: TicketStatus;

  @CreateDateColumn()
  createdAt: Date;
}
