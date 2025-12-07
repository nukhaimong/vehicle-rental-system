import { Request, Response } from 'express';
import { authServices } from './auth.services';

const loginUser = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  try {
    const result = await authServices.loginUser(email, password);
    if (typeof result === 'string') {
      return res.status(400).json({
        success: false,
        message: result,
      });
    }
    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Authentication error:',
      error,
    });
  }
};

export const authControllers = {
  loginUser,
};
