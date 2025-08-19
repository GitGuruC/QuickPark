import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { User } from './user.model';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UserService {
  constructor(@InjectModel(User) private userModel: typeof User) {}

  async register(username: string, email: string, password: string): Promise<User> {
    const hashedPassword = await bcrypt.hash(password, 10);
  
    try {
      // Пытаемся создать пользователя
      const user = await this.userModel.create({
        username,
        email,
        password: hashedPassword
      });
      return user;
    } catch (error) {
      throw error;
    }
  }

  async login(email: string, password: string): Promise<User | null> {
    if (!email || !password) {
      throw new Error('Email и пароль обязательны для входа');
    }
  
    // Ищем пользователя по email
    const user = await this.userModel.findOne({ where: { email } });
  
    if (!user) {
      console.log('Пользователь с таким email не найден');
      return null; // Если пользователя нет, возвращаем null
    }
  
    // Используем dataValues для доступа к данным
    const { password: hashedPassword, username } = user.dataValues;
  
    // Проверяем, что пароль существует и соответствует хешу
    if (!hashedPassword) {
      console.log('Пароль для этого пользователя не найден');
      return null; // Если пароля нет в базе, возвращаем null
    }
  
    // Сравниваем введённый пароль с хешированным
    const isPasswordValid = await bcrypt.compare(password, hashedPassword);
  
    if (!isPasswordValid) {
      console.log('Неверный пароль');
      return null; // Если пароли не совпали, возвращаем null
    }
  
    console.log('Вход успешен');
    return user; // Возвращаем пользователя
  }

  async updateProfile(id: number, email: string, car_number:string, password?: string,): Promise<User> {
    const user = await this.userModel.findByPk(id);
    if (!user) throw new Error('Пользователь не найден');
  
    console.log('Найден пользователь:', user.dataValues);
  
    if (email && email !== user.email) {
      user.email = email;
    }
  
    if (password && password.trim().length > 0) {
      const hashed = await bcrypt.hash(password, 10);
      user.password = hashed;
    }
  
    if (car_number && car_number !== user.car_number) {
      user.car_number = car_number;
    }

    await user.update(
      {
        email: email || user.email,
        password: password ? await bcrypt.hash(password, 10) : user.password,
        car_number: car_number || user.car_number,
      },
      { fields: ['email', 'password', 'car_number'] }
    );
    
  
    return user;
  }
  
  
  
}
