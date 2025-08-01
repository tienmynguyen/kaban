import { Request, Response } from 'express';
import { UserService } from '~/services/users.services';

export class UserController {
  static async getProfile(req: Request, res: Response) {
    const userId = Number(req.params.id);

    try {
      const user = await UserService.getUserById(userId);
      if (!user) {
        return res.status(404).json({ message: 'Không tìm thấy người dùng' });
      }
      res.json(user);
    } catch (error) {
      res.status(500).json({
        message: 'Lỗi khi lấy thông tin người dùng',
        detail: error instanceof Error ? error.message : error,
      });
    }
  }

  static async updateProfile(req: Request, res: Response) {
    const userId = Number(req.params.id);
    const { email, name, image } = req.body;

    try {
      const updatedUser = await UserService.updateUserProfileById(userId, { email, name, image });
      res.json(updatedUser);
    } catch (error) {
      res.status(400).json({
        error: 'Cập nhật không thành công',
        detail: error instanceof Error ? error.message : error,
      });
    }
  }
}
