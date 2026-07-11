import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { BookingStatusEnum } from './dto/update-booking-status.dto';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingStatusDto } from './dto/update-booking-status.dto';

@Injectable()
export class BookingsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createBookingDto: CreateBookingDto) {
    // Check if service exists
    const service = await this.prisma.service.findUnique({
      where: { id: createBookingDto.serviceId },
    });

    if (!service) {
      throw new NotFoundException('Service not found');
    }

    // Booking date cannot be in the past
    const bookingDate = new Date(createBookingDto.bookingDate);
    const today = new Date();

    today.setHours(0, 0, 0, 0);

    if (bookingDate < today) {
      throw new BadRequestException(
        'Booking date cannot be in the past',
      );
    }

    // Prevent duplicate bookings
    const existingBooking = await this.prisma.booking.findFirst({
      where: {
        serviceId: createBookingDto.serviceId,
        bookingDate,
        bookingTime: createBookingDto.bookingTime,
      },
    });

    if (existingBooking) {
      throw new BadRequestException(
        'This slot is already booked',
      );
    }

    return this.prisma.booking.create({
      data: createBookingDto,
    });
  }

  async findAll() {
    return this.prisma.booking.findMany({
      include: {
        service: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: number) {
    const booking = await this.prisma.booking.findUnique({
      where: { id },
      include: {
        service: true,
      },
    });

    if (!booking) {
      throw new NotFoundException('Booking not found');
    }

    return booking;
  }

  async updateStatus(
    id: number,
    dto: UpdateBookingStatusDto,
  ) {
    const booking = await this.findOne(id);

    if (
      booking.status === BookingStatusEnum.CANCELLED &&
      dto.status === BookingStatusEnum.COMPLETED
    ) {
      throw new BadRequestException(
        'Cancelled booking cannot be completed',
      );
    }

    return this.prisma.booking.update({
      where: { id },
      data: {
        status: dto.status,
      },
    });
  }

  async cancel(id: number) {
    await this.findOne(id);

    return this.prisma.booking.update({
      where: { id },
      data: {
        status: BookingStatusEnum.CANCELLED,
      },
    });
  }
}