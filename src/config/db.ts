import { Pool } from 'pg';
import config from './index';
export const pool = new Pool({
  connectionString: `${config.connectionString}`,
});
const initDB = async () => {
  await pool.query(`
  CREATE TABLE IF NOT EXISTS users(
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(100) NOT NULL,
    phone VARCHAR(15) NOT NULL,
    role VARCHAR(20) CHECK (role IN ('admin', 'customer')) NOT NULL
  )`);
  await pool.query(`
    
    CREATE TABLE IF NOT EXISTS vehicles(
      id SERIAL PRIMARY KEY,
      vehicle_name VARCHAR(100) NOT NULL,
      type VARCHAR(20) CHECK (type IN ('car', 'bike', 'van', 'SUV')) NOT NULL,
      registration_number VARCHAR(50) NOT NULL UNIQUE,
      daily_rent_price NUMERIC CHECK(daily_rent_price > 0) NOT NULL,
      availability_status VARCHAR(20) CHECK (availability_status IN ('available', 'booked')) NOT NULL
    )`);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS bookings(
      id SERIAL PRIMARY KEY,
      customer_id INT REFERENCES users(id),
      vehicle_id INT REFERENCES vehicles(id),
      rent_start_date DATE NOT NULL,
      rent_end_date DATE CHECK (rent_end_date > rent_start_date) NOT NULL,
      total_price NUMERIC NOT NULL CHECK (total_price > 0),
      status VARCHAR(20) CHECK (status IN ('active', 'cancelled', 'returned'))
    )`);
};

export default initDB;
