/*            dto               */
import {
  IsDate,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';
import { statusTask } from '../status.enum';
import { ApiProperty } from '@nestjs/swagger';

export class CreateTaskDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  title!: string;

  @IsOptional()
  @IsString()
  @ApiProperty()
  description?: string;

  @IsEnum(statusTask)
  @ApiProperty()
  status!: statusTask.PENDING;
}
