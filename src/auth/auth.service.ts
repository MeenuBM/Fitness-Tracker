import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../users/user.entity';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>,
  ) {}

  async signup(email: string, password: string, name: string) {
    const user = this.userRepo.create({ name, email, password });
    const savedUser = await this.userRepo.save(user);
  return {message: 'Signup successful', user: savedUser};
  }

  async login(email: string, password: string) {
    const user = await this.userRepo.findOne({ where: { email, password } });
    if (user && user.password === password) {
      return { message: 'Login success', user };
    }
    return { message: 'Invalid email or password' };
  }
}
