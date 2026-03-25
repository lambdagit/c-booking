import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest'; 
import { AppModule } from '../src/app.module';
import { DataSource } from 'typeorm';

describe('Tickets (e2e) - Double Booking Protection', () => {
  let app: INestApplication;
  let dataSource: DataSource;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe());
    await app.init();

    dataSource = moduleFixture.get<DataSource>(DataSource);
    await dataSource.query('TRUNCATE TABLE ticket RESTART IDENTITY CASCADE');
  });

  afterAll(async () => {
    await app.close();
  });

  it('Should prevent double booking (Conflict 409)', async () => {
    const bookingData = {
      seatId: 10,
      userId: 1,
    };

    const response1 = await request(app.getHttpServer())
      .post('/reserve')
      .send(bookingData);

    expect(response1.status).toBe(201);
    expect(response1.body.ticket.seatId).toBe(10);

    const response2 = await request(app.getHttpServer())
      .post('/reserve')
      .send(bookingData);

    expect(response2.status).toBe(409);
    expect(response2.body.message).toContain('Seat already taken');
  });

  it('Should endure Race Condition', async () => {
    const bookingData = {
      seatId: 20,
    };

    const agent = request(app.getHttpServer());

    const requests = Array
      .from({length: 10})
      .map((_, i) => 
        agent
            .post('/reserve')
            .send(Object.assign(bookingData, {
              userId: i+1
            }))
      );

    const results = await Promise.all(requests);

    const successCount = results.filter((res) => res.status === 201).length;
    const conflictCount = results.filter((res) => res.status === 409).length;

    expect(successCount).toBe(1);
    expect(conflictCount).toBe(9);
  });
});
