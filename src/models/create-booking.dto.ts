// create-booking.dto.ts
import { IsInt } from 'class-validator';

export class CreateBookingDto {
  @IsInt()
  seatId: number;

  @IsInt()
  userId: number;
}
