import express from 'express';
import { usersControllers } from './users.controllers';
import auth from '../../middleware/auth';

const router = express.Router();

router.post('/auth/signup', usersControllers.registerUser);
router.get('/users', auth(), usersControllers.getUsers);
router.put('/users/:userId', auth(), usersControllers.updateUser);
router.delete('/users/:userId', auth(), usersControllers.deleteUser);

export const userRouter = router;
