import bycrypt from 'bcryptjs';
import { pool } from '../../config/db';

const registerUser = async (payload: Record<string, unknown>) => {
  const { name, email, password, phone, role } = payload;
  if (!password || typeof password !== 'string' || password.length < 6) {
    return 'Password must be at least 6 characters long';
  }

  const hashedPassword = await bycrypt.hash(password, 10);
  const result = await pool.query(
    `
    INSERT INTO users (name, email, password, phone, role) VALUES ($1, $2, $3, $4, $5) RETURNING id, name, email, phone, role
    `,
    [name, email, hashedPassword, phone, role],
  );

  return result;
};

const getUsers = async () => {
  const result = await pool.query(`
    SELECT id, name, email, phone, role FROM users
    `);
  return result;
};
const getSingleUser = async (id: string) => {
  const result = await pool.query(
    `
    SELECT * FROM users WHERE id=$1
    `,
    [id],
  );
  return result;
};
const updateOwn = async (id: string, payload: Record<string, unknown>) => {
  const cleanValue = (value: unknown) => {
    return value === undefined ? null : value;
  };
  const { name, email, phone } = payload;
  const result = await pool.query(
    `
    UPDATE users SET
    name = COALESCE($1, name),
    email = COALESCE($2, email),
    phone = COALESCE($3, phone) WHERE id=$4 RETURNING name, email, phone, role
    `,
    [cleanValue(name), cleanValue(email), cleanValue(phone), id],
  );
  return result;
};
const updateUser = async (id: string, payload: Record<string, unknown>) => {
  const cleanValue = (value: unknown) => {
    return value === undefined ? null : value;
  };
  const { name, email, phone, role } = payload;
  const result = await pool.query(
    `
    UPDATE users SET
    name = COALESCE($1, name),
    email = COALESCE($2, email),
    phone = COALESCE($3, phone),
    role = COALESCE($4, role) WHERE id=$5 RETURNING id, name, email, phone, role
    `,
    [
      cleanValue(name),
      cleanValue(email),
      cleanValue(phone),
      cleanValue(role),
      id,
    ],
  );
  return result;
};

const deleteUser = async (id: string) => {
  await pool.query(
    `
  DELETE FROM bookings
  WHERE customer_id = $1
  AND status != 'active'
`,
    [id],
  );

  const result = await pool.query(
    `
    DELETE FROM users u 
    WHERE u.id = $1 
      AND NOT EXISTS(
      SELECT 1 FROM bookings b
      WHERE b.customer_id = u.id AND
      b.status = 'active'
      )
    `,
    [id],
  );
  return result;
};

export const usersServices = {
  registerUser,
  getUsers,
  updateUser,
  getSingleUser,
  updateOwn,
  deleteUser,
};
