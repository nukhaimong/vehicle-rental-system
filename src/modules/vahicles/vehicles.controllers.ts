import { Request, Response } from 'express';
import { vehicleService } from './vehicles.services';
import { userInfo } from 'os';
import { usersServices } from '../users/users.services';

const addVehicle = async (req: Request, res: Response) => {
  try {
    if (req.user?.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Only Admin Can Add Vehicle',
      });
    }
    const result = await vehicleService.addVehicle(req.body);
    res.status(201).json({
      success: true,
      message: 'Vehicle created successfully',
      data: {
        ...result.rows[0],
        daily_rent_price: Number(result.rows[0].daily_rent_price),
      },
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Server Side Error',
    });
  }
};
const getVehicles = async (req: Request, res: Response) => {
  try {
    const result = await vehicleService.getVehicles();
    if (result.rows.length === 0) {
      res.status(200).json({
        success: true,
        message: 'No vehicles found',
        data: result.rows,
      });
    }
    res.status(200).json({
      success: true,
      message: 'Vehicles retrieved successfully',
      data: result.rows.map((vehicle) => ({
        ...vehicle,
        daily_rent_price: Number(vehicle.daily_rent_price),
      })),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Side Error',
    });
  }
};

const getSingleVehicle = async (req: Request, res: Response) => {
  const { vehicleId } = req.params;
  try {
    const result = await vehicleService.getSingleVehicle(vehicleId as string);

    res.status(200).json({
      success: true,
      message: 'Vehicle retrieved successfully',
      data: {
        ...result.rows[0],
        daily_rent_price: Number(result.rows[0].daily_rent_price),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Side Error',
    });
  }
};

const updateVehicle = async (req: Request, res: Response) => {
  const { vehicleId } = req.params;
  try {
    if (req.user?.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Only admin can update vehicle data.',
      });
    }
    const result = await vehicleService.updateVehicle(vehicleId!, req.body);

    res.status(200).json({
      success: true,
      message: 'Vehicle updated successfully',
      data: {
        ...result.rows[0],
        daily_rent_price: Number(result.rows[0].daily_rent_price),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal Server Error',
    });
  }
};

const deleteVehicle = async (req: Request, res: Response) => {
  const { vehicleId } = req.params;
  try {
    if (req.user?.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Only admin can delete vehicle',
      });
    }
    const result = await vehicleService.deleteVehicle(vehicleId as string);
    console.log(result);
    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: 'No vehicle found with this id or vehicle is active booking',
      });
    }
    res.status(200).json({
      success: true,
      message: 'Vehicle deleted successfully',
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: 'Server Side Error',
      error,
    });
  }
};

export const vehicleController = {
  addVehicle,
  getVehicles,
  getSingleVehicle,
  updateVehicle,
  deleteVehicle,
};
