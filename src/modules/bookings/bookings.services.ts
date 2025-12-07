import { compareSync } from 'bcryptjs';
import { pool } from '../../config/db';

const createBookings = async (payload: Record<string, unknown>) => {
  const { customer_id, vehicle_id, rent_start_date, rent_end_date } = payload;

  const vehicle = await pool.query(
    `
    SELECT vehicle_name, daily_rent_price FROM vehicles WHERE id=$1
    `,
    [vehicle_id],
  );

  const daily_rent_price = Number(vehicle.rows[0].daily_rent_price);

  const startDate = new Date(rent_start_date as string);
  const endDate = new Date(rent_end_date as string);
  if (endDate < startDate) {
    return 'You must select future date of start date';
  }
  const diff = endDate.getTime() - startDate.getTime();
  const days = diff / (24 * 60 * 60 * 1000);

  const totalRentPrice = Math.ceil(days) * daily_rent_price;

  const result = await pool.query(
    `
    INSERT INTO bookings(
    customer_id, 
    vehicle_id, 
    rent_start_date, 
    rent_end_date,
    total_price,
    status
    ) VALUES($1, $2, $3, $4, $5, $6) RETURNING *`,
    [
      customer_id,
      vehicle_id,
      rent_start_date,
      rent_end_date,
      totalRentPrice,
      'active',
    ],
  );
  //update vehicel availability status
  await pool.query(
    `
    UPDATE vehicles Set 
    availability_status = $1 WHERE id=$2
    `,
    ['booked', vehicle_id],
  );
  return {
    result: {
      ...result.rows[0],
      rent_start_date: result.rows[0].rent_start_date
        .toISOString()
        .slice(0, 10),
      rent_end_date: result.rows[0].rent_end_date.toISOString().slice(0, 10),
      total_price: Number(result.rows[0].total_price),
    },
    vehicle: {
      ...vehicle.rows[0],
      daily_rent_price: Number(vehicle.rows[0].daily_rent_price),
    },
  };
};

const getOwnBooking = async (email: string) => {
  const result = await pool.query(
    `
    SELECT id FROM users WHERE email = $1
    `,
    [email],
  );
  const id = result.rows[0].id;
  return await pool.query(
    `
    SELECT * FROM bookings WHERE customer_id=$1
    `,
    [id],
  );
};

const getAllBookings = async () => {
  const result = await pool.query(`
    SELECT * FROM bookings
    `);
  return result;
};

const updateBooking = async (role: string, id: string) => {
  console.log(role);
  const getBooking = await pool.query(
    `
      SELECT vehicle_id FROM bookings WHERE id=$1
      `,
    [id],
  );
  const vehicle_id = getBooking.rows[0].vehicle_id;

  if (role !== 'admin') {
    const cancelled = await pool.query(
      `
      UPDATE bookings SET status = $1 WHERE id=$2 RETURNING *
      `,
      ['cancelled', id],
    );

    await pool.query(
      `
      UPDATE vehicles SET availability_status = 'available' WHERE id=$1 
      `,
      [vehicle_id],
    );
    return cancelled;
  }
  const result = await pool.query(
    `
      UPDATE bookings SET status = $1 WHERE id=$2 RETURNING *
      `,
    ['returned', id],
  );
  await pool.query(
    `
      UPDATE vehicles SET availability_status = 'available' WHERE id=$1
      `,
    [vehicle_id],
  );
  return result;
};
export const bookingServices = {
  createBookings,
  getAllBookings,
  updateBooking,
  getOwnBooking,
};
