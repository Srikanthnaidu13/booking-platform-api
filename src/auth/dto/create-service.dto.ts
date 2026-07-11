import { ApiProperty } from '@nestjs/swagger';
import {
  IsBoolean,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsString,
} from 'class-validator';

export class CreateServiceDto {
  @ApiProperty({ example: 'Hair Cut' })
  @IsString()
  @IsNotEmpty()
  title!: string;

  @ApiProperty({ example: 'Professional hair cutting service' })
  @IsString()
  @IsNotEmpty()
  description!: string;

  @ApiProperty({ example: 30 })
  @IsNumber()
  @IsPositive()
  duration!: number;

  @ApiProperty({ example: 250 })
  @IsNumber()
  @IsPositive()
  price!: number;

  @ApiProperty({ example: true })
  @IsBoolean()
  isActive!: boolean;
}