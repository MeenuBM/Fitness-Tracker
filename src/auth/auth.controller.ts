import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignupDto } from './dto/signup.dto';
import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signup')
  signup(@Body() body: SignupDto) {
    console.log(body);
     this.authService.signup(body.email, body.password, body.name);
     return { message: 'Signup successful!' }; 
    }

  @Post('login')
  login(@Body() body:LoginDto) {
    return this.authService.login(body.email, body.password);
  }
}
