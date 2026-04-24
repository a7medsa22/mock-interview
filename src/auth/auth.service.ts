import { ForbiddenException, Injectable } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import { UserService } from 'src/user/user.service';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login';
import { JwtService } from '@nestjs/jwt';
import { PayLoad } from 'src/common/interfaces/jwt-token.interface';
import { UserMetadata } from 'src/common/interfaces/user-response.interface';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const userExists = await this.userService.findByEmail(dto.email);
    if (userExists) {
      throw new ForbiddenException(
        'Email already in use. Please login or use another email.',
      );
    }

    const salt = await bcrypt.genSalt();
    const hashPassword = await bcrypt.hash(dto.password, salt);

    const user = await this.userService.create(dto, hashPassword);
    if (!user) {
      throw new ForbiddenException('Registration failed, please try again.');
    }

    return { message: 'Successfully registered. You can now log in.' };
  }

  async login(user: UserMetadata) {
    const payload: PayLoad = { sub: user.id, email: user.email };

    return {
      access_Token: this.jwtService.sign(payload),
    };
  }
  async validateUser(dto: LoginDto) {
    const user = await this.userService.findByEmail(dto.email);
    if (!user) return null;

    const isPasswordValid = await bcrypt.compare(dto.password, user.password);
    if (isPasswordValid) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }
}
