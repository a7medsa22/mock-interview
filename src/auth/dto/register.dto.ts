import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsStrongPassword,
  MinLength,
} from 'class-validator';

export class RegisterDto {
  @IsOptional()
  name?: string;

  @IsEmail()
  email!: string;

  @IsStrongPassword()
  @IsNotEmpty()
  @MinLength(6)
  password!: string;
}
