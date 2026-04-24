import { PassportStrategy } from '@nestjs/passport';
import { AuthService } from '../auth.service';
import { LoginDto } from '../dto/login';
import { UnauthorizedException } from '@nestjs/common';
import { Strategy } from 'passport-local';

export class LocalStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly authService: AuthService) {
    super();
  }

  async validate(dto: LoginDto) {
    const user = await this.authService.validateUser(dto);
    if (!user) throw new UnauthorizedException('failed login');

    return user;
  }
}
