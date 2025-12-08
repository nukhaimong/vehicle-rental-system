import express, { Request, Response } from 'express';

import { userRouter } from './modules/users/users.routes';
import { authRouter } from './modules/auth/auth.routes';
import { vehicleRouter } from './modules/vahicles/vehicles.routes';
import { bookingRouter } from './modules/bookings/bookings.routes';

const app = express();
app.use(express.json());

app.use('/api/v1', userRouter);
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/vehicles', vehicleRouter);
app.use('/api/v1/bookings', bookingRouter);

app.get('/', (req: Request, res: Response) => {
  res.send('Welcome to vehicle rental app');
});

app.use((req: Request, res: Response) => {
  res.status(404).json({ message: 'Not Found The Route' });
});

export default app;
