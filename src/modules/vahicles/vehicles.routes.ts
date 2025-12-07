import express from 'express';
import { vehicleController } from './vehicles.controllers';
import auth from '../../middleware/auth';

const router = express.Router();

router.post('/', auth(), vehicleController.addVehicle);
router.get('/', vehicleController.getVehicles);
router.get('/:vehicleId', vehicleController.getSingleVehicle);
router.put('/:vehicleId', auth(), vehicleController.updateVehicle);
router.delete('/:vehicleId', auth(), vehicleController.deleteVehicle);

export const vehicleRouter = router;
