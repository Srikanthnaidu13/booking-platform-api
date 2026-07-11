import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsInt,
  IsISO8601,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateBookingDto {
  @ApiProperty({ example: 'Srikanth' })
  @IsString()
  customerName!: string;

  @ApiProperty({ example: 'srikanth@example.com' })
  @IsEmail()
  customerEmail!: string;

  @ApiProperty({ example: '9876543210' })
  @IsString()
  customerPhone!: string;

  @ApiProperty({ example: 2 })
  @IsInt()
  serviceId!: number;

  @ApiProperty({ example: '2026-07-15T10:00:00.000Z' })
  @IsISO8601()
  bookingDate!: string;

  @ApiProperty({ example: '10:00 AM' })
  @IsString()
  bookingTime!: string;

  @ApiProperty({
    example: 'Haircut appointment',
    required: false,
  })
  @IsOptional()
  @IsString()
  notes?: string;
}