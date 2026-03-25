# Concert ticket booking service

## Installation
```bash
npm i
```

## Configuration
Use .env.template to setup .env(Development) and .env.test(Testing)

## API Endpoints
URL: `/reserve`
Method: `POST`
Payload:
```json
{
  "userId": 1,
  "seatId": 32
}
```

Success (`201` Created):
```json
{ "id": 1, "userId": 1, "seatId": 32, "status": "reserved" }
```

Conflict (`409`):
```json
{ "statusCode": 409, "message": "Seat already taken" }
```

## Testing
```bash
npm run test:e2e 
```