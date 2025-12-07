import { pool } from '../../config/db';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import config from '../../config';

const loginUser = async (email: string, password: string) => {
  const result = await pool.query(
    `
      SELECT * FROM users WHERE email = $1 `,
    [email],
  );

  if (result.rows.length === 0) {
    return 'User not found';
  }
  const user = result.rows[0];
  console.log(user);
  const matchPassword = await bcrypt.compare(password, user.password);
  if (!matchPassword) {
    return 'Invalid password';
  }
  // generate token
  const token = jwt.sign(
    { name: user.name, email: user.email, role: user.role },
    config.jwtSecret as string,
    { expiresIn: '7d' },
  );

  console.log('token: ', token);
  delete user.password;
  return { token, user };
};

export const authServices = {
  loginUser,
};
