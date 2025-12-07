import { NextFunction, Request, Response } from 'express';
import jwt, { JwtPayload } from 'jsonwebtoken';
import config from '../config';

const auth = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const BearToken = req.headers.authorization;
    if (!BearToken || !BearToken.startsWith('Bearer')) {
      return res
        .status(401)
        .json({ success: false, message: 'No Token provided' });
    }
    const token = BearToken.split(' ')[1];
    try {
      if (!token) {
        return res.status(500).json({
          success: false,
          message: 'You are not authorized',
        });
      }
      const decodeToken = jwt.verify(
        token,
        config.jwtSecret as string,
      ) as JwtPayload;

      req.user = decodeToken;
      console.log('decodeToken:', decodeToken);

      if (roles.length && !roles.includes(decodeToken.role)) {
        return res.status(403).json({
          success: false,
          message: 'Forbidden',
        });
      }
      next();
    } catch (error) {
      res.status(500).json({
        success: true,
        message: 'Invalid Token',
      });
    }
  };
};

export default auth;
