import { Controller, Post, Body, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {

  constructor(private authService: AuthService) { }

  @Post('register')
  async register(@Body() dto: RegisterDto) {

    const hashedPassword = await this.authService.hashPassword(dto.password)

    return {
      message: 'User ready for creation',
      email: dto.email,
      passwordHash: hashedPassword
    }

  }

  @Post('login')
  async login(@Body() dto: LoginDto) {

    // temporary mock user
    const storedPassword = await this.authService.hashPassword('123456')

    const isValid = await this.authService.comparePassword(
      dto.password,
      storedPassword
    )

    if (!isValid) {
      throw new UnauthorizedException('Invalid credentials')
    }

    const token = this.authService.generateToken({
      email: dto.email
    })

    return {
      access_token: token
    }

  }

}