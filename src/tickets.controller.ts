import { Controller, Post, Body } from "@nestjs/common";
import { TicketsService } from "./tickets.service";
import { CreateBookingDto } from "./models/create-booking.dto";

@Controller()
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}

  @Post('reserve')
  async reserve(@Body() createBookingDto: CreateBookingDto) {
    const ticket = await this.ticketsService.createBooking(
      createBookingDto.seatId,
      createBookingDto.userId,
    );
    
    return {
      message: 'Successful reserved',
      ticket,
    };
  }
}
