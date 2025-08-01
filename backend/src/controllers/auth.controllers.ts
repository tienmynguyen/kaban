import { NextFunction, Request, Response } from 'express';
import { TokenTypeValue } from '~/constants/type.constants';
import { UserService } from '~/services/users.services';
import { NewUserType } from '~/types/user.type';
import { comparePassword } from '~/utils/crypto';
import { CustomError } from '~/utils/error';
import { signAccessToken, signRefreshToken } from '~/utils/jwt';
import { LoginBodyType, RegisterBodyType } from '~/validations/auth.validations';

export class AuthController {
  static async register(req: Request, res: Response, next: NextFunction) {
    try {
      const newUser: RegisterBodyType = req.body;
      const existingUser = await UserService.getUserByEmail(newUser.email);

      if (existingUser) {
        return next(new CustomError('Email đã tồn tại!', 409));
      }

      const userData: NewUserType = {
        email: newUser.email,
        password: newUser.password,
        name: newUser.name,
        image: newUser.image,
      };

      await UserService.createNewUser(userData);

      return res.status(201).json({
        status: 'success',
        message: 'Đăng ký thành công.',
      });
    } catch (error) {
      next(error);
    }
  }

  static async login(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, password }: LoginBodyType = req.body;
      const user = await UserService.getUserByEmail(email);

      if (!user) {
        return next(new CustomError('Email không tồn tại!', 404));
      }

      const isPasswordMatch = await comparePassword(password, user.password);

      if (!isPasswordMatch) {
        return next(new CustomError('Email hoặc mật khẩu không đúng!', 401));
      }

      const [accessToken, refreshToken] = await Promise.all([
        signAccessToken({ payload: { userId: user.id, tokenType: TokenTypeValue.ACCESS_TOKEN } }),
        signRefreshToken({ payload: { userId: user.id, tokenType: TokenTypeValue.REFRESH_TOKEN } }),
      ]);

      const { password: _password, ...userWithoutPassword } = user;

      return res.status(200).json({
        status: 'success',
        message: 'Đăng nhập thành công',
        data: {
          user: userWithoutPassword,
          accessToken,
          refreshToken,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  static async logout(req: Request, res: Response, _next: NextFunction) {
    return res.status(200).json({ message: 'Đăng xuất thành công' });
  }
}
