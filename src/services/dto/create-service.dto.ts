import { IsOptional } from 'class-validator';
import {
  IsBoolean,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsString,
} from 'class-validator';

export class CreateServiceDto {
  @IsString()
  @IsNotEmpty()
  title!: string;

  @IsString()
  @IsNotEmpty()
  description!: string;

  @IsNumber()
  @IsPositive()
  duration!: number;

  @IsNumber()
  @IsPositive()
  price!: number;

   @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}