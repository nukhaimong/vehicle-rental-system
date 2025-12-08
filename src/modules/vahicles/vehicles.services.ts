import { pool } from '../../config/db';

const addVehicle = async (payload: Record<string, unknown>) => {
  const {
    vehicle_name,
    registration_number,
    type,
    daily_rent_price,
    availability_status,
  } = payload;
  const result = await pool.query(
    `
    INSERT INTO vehicles (vehicle_name, registration_number,type, daily_rent_price, availability_status) VALUES($1, $2, $3, $4, $5) RETURNING *
    `,
    [
      vehicle_name,
      registration_number,
      type,
      daily_rent_price,
      availability_status,
    ],
  );
  return result;
};
const getVehicles = async () => {
  const result = await pool.query(`
    SELECT * FROM vehicles
    `);
  return result;
};
const getSingleVehicle = async (vehicleId: string) => {
  const result = await pool.query(`SELECT * FROM vehicles WHERE id = $1`, [
    vehicleId,
  ]);
  return result || null;
};

const updateVehicle = async (id: string, payload: Record<string, unknown>) => {
  const cleanValue = (value: unknown) => {
    return value === undefined ? null : value;
  };
  const {
    vehicle_name,
    registration_number,
    type,
    daily_rent_price,
    availability_status,
  } = payload;
  const result = await pool.query(
    `
    UPDATE vehicles SET 
    vehicle_name = COALESCE($1, vehicle_name),
    registration_number = COALESCE($2, registration_number),
    type = COALESCE($3, type),
    daily_rent_price = COALESCE($4, daily_rent_price),
    availability_status = COALESCE($5, availability_status) WHERE id = $6 RETURNING *
    `,
    [
      cleanValue(vehicle_name),
      cleanValue(registration_number),
      cleanValue(type),
      cleanValue(daily_rent_price),
      cleanValue(availability_status),
      id,
    ],
  );
  return result;
};

const deleteVehicle = async (id: string) => {
  await pool.query(
    `
  DELETE FROM bookings
  WHERE vehicle_id = $1
  AND status != 'active'
`,
    [id],
  );

  const result = await pool.query(
    `
  DELETE FROM vehicles
  WHERE id = $1
  AND NOT EXISTS (
    SELECT 1 FROM bookings
    WHERE vehicle_id = $1
    AND status = 'active'
  )
`,
    [id],
  );
  return result;
};

export const vehicleService = {
  addVehicle,
  getVehicles,
  getSingleVehicle,
  updateVehicle,
  deleteVehicle,
};
