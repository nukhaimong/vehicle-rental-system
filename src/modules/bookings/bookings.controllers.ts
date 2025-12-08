import { Request, Response } from 'express';
import { bookingServices } from './bookings.services';

const createBookings = async (req: Request, res: Response) => {
  try {
    const result = await bookingServices.createBookings(req.body);
    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      data: result,
    });
    console.log(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server side error',
    });
  }
};
const getBooking = async (req: Request, res: Response) => {
  try {
    if (req.user?.role !== 'admin') {
      const result = await bookingServices.getOwnBooking(req.user?.email);
      return res.status(200).json({
        success: true,
        message: 'Your bookings retrieved successfully',
        data: result.rows[0],
      });
    }
    const result = await bookingServices.getAllBookings();
    res.status(200).json({
      success: true,
      message: 'Bookings retrieved successfully',
      data: result.rows.map((booking) => ({
        ...booking,
        rent_start_date: booking.rent_start_date.toISOString().slice(0, 10),
        rent_end_date: booking.rent_end_date.toISOString().slice(0, 10),
        total_price: Number(booking.total_price),
      })),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server side error',
    });
  }
};

const updateBooking = async (req: Request, res: Response) => {
  const { bookingId } = req.params;
  try {
    const result = await bookingServices.updateBooking(
      req.user?.role,
      bookingId as string,
    );
    if (req.user?.role !== 'admin') {
      return res.status(200).json({
        success: true,
        message: 'Booking cancelled successfully',
        data: {
          ...result.rows[0],
          rent_start_date: result.rows[0].rent_start_date
            .toISOString()
            .slice(0, 10),
          rent_end_date: result.rows[0].rent_end_date
            .toISOString()
            .slice(0, 10),
          total_price: Number(result.rows[0].total_price),
        },
      });
    }
    res.status(200).json({
      success: true,
      message: 'Booking marked as returned. Vehicle is now available',
      data: {
        ...result.rows[0],
        rent_start_date: result.rows[0].rent_start_date
          .toISOString()
          .slice(0, 10),
        rent_end_date: result.rows[0].rent_end_date.toISOString().slice(0, 10),
        total_price: Number(result.rows[0].total_price),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server side error',
      error,
    });
  }
};

export const bookingController = {
  createBookings,
  updateBooking,
  getBooking,
};
