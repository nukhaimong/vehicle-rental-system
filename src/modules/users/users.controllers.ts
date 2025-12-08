import { Request, Response } from 'express';
import { usersServices } from './users.services';
import { Result } from 'pg';

const registerUser = async (req: Request, res: Response) => {
  const { email } = req.body;
  try {
    if (email !== email.toLowerCase()) {
      return res.status(400).json({
        success: false,
        message: 'Email must be in lowercase',
      });
    }
    const result = await usersServices.registerUser(req.body);
    if (typeof result === 'string') {
      return res.status(400).json({
        success: false,
        message: result,
      });
    }

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: result.rows[0],
    });
  } catch (error: any) {
    console.log('error: ', error);
    res.status(500).json({
      message: error.msg,
      success: false,
    });
  }
};
const getUsers = async (req: Request, res: Response) => {
  try {
    if (req.user?.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Only Admin can see all users info.',
      });
    }
    const result = await usersServices.getUsers();
    res.status(200).json({
      success: true,
      message: 'Users retrieved successfully',
      data: result.rows,
    });
  } catch (error) {
    res.status(500).json({
      success: true,
      message: 'Server side error: ',
      error,
    });
  }
};
const updateUser = async (req: Request, res: Response) => {
  const { userId } = req.params;
  try {
    if (req.user?.role !== 'admin') {
      const getUser = await usersServices.getSingleUser(userId!);
      if (getUser.rows[0]?.email !== req.user?.email) {
        return res.status(403).json({
          success: false,
          message: 'Only Admin can update others info',
        });
      }
      const updateUser = await usersServices.updateOwn(userId!, req.body);
      return res.status(200).json({
        success: true,
        message: 'User updated successfully',
        data: updateUser.rows[0],
      });
    }
    const result = await usersServices.updateUser(userId!, req.body);
    res.status(200).json({
      success: true,
      message: 'User updated successfully',
      data: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server side error',
    });
  }
};
const deleteUser = async (req: Request, res: Response) => {
  const { userId } = req.params;
  try {
    if (req.user?.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Only Admin Can Delete User',
      });
    }
    const result = await usersServices.deleteUser(userId!);
    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: 'No user found with this id or user is active booking',
      });
    }
    res.status(200).json({
      success: true,
      message: 'User deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server side error: ',
      error,
    });
  }
};

export const usersControllers = {
  registerUser,
  getUsers,
  updateUser,
  deleteUser,
};
