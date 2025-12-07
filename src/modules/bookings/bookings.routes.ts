import express from 'express';
import auth from '../../middleware/auth';
import { bookingController } from './bookings.controllers';
const router = express.Router();

router.post('/', auth(), bookingController.createBookings);
router.put('/:bookingId', auth(), bookingController.updateBooking);
router.get('/', auth(), bookingController.getBooking);
export const bookingRouter = router;
