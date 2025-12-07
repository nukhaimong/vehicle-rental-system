import cron from 'node-cron';
import { pool } from '../config/db';

const autoReturnBooking = () => {
  cron.schedule('0 * * * *', async () => {
    try {
      const expiredDate = await pool.query(`
        SELECT id, vehicle_id FROM bookings WHERE rent_end_date < CURRENT_DATE and status = 'active'
        `);

      for (const booking of expiredDate.rows) {
        await pool.query(
          `
          UPDATE bookings SET status = 'returned' WHERE id=$1
          `,
          [booking.id],
        );
        await pool.query(
          `
        UPDATE vehicles SET availability_status = 'available' WHERE id=$1 
        AND NOT EXISTS (
        SELECT 1 FROM bookings WHERE vehicle_id = $1 AND status = 'active')
        `,
          [booking.vehicle_id],
        );
      }
    } catch (error) {
      console.log('Cron ERROR in auto returning: ', error);
    }
  });
};

export default autoReturnBooking;
