import { Controller, Post, Body } from '@nestjs/common';
import { UserService } from './user.service';

@Controller()
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post('register')
  async register(
    @Body('username') username: string,
    @Body('email') email: string,
    @Body('password') password: string
  ) {
    const user = await this.userService.register(username, email, password);
    return { message: 'Регистрация успешна', user };
  }

  @Post('login')
  async login(
    @Body('email') email: string,
    @Body('password') password: string
  ) {
    
    if (!email || !password) {
      return { message: 'Email и пароль обязательны для входа' };
    }
  
    const user = await this.userService.login(email, password);
    if (!user) {
      return { message: 'Неверный email или пароль' };
    }
  
    return { message: 'Вход успешен', user };
  }
  @Post('update-profile')
async updateProfile(
  @Body('id') id: number,
  @Body('email') email: string,
  @Body('car_number') car_number: string,
  @Body('password') password?: string,
) {
  const updatedUser = await this.userService.updateProfile(id, email,car_number, password);
  return {
    success: true,
    user: updatedUser,
    message: 'Профиль обновлен',
  };
}

}
