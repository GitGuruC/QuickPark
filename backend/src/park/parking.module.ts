import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { ParkingSpot } from './parkingspot.model';  // Импортируем модель парковочных мест
import { ParkingArea } from './parkingarea.model'; // Импортируем модель парковок
import { ParkingService } from './parking.service';
import { ParkingController } from './parking.controller';
import { Reservation } from './reservation.model';
import { User } from 'src/user/user.model';
import { ReservationHistory } from './reservationhistory.model';
@Module({
  imports: [SequelizeModule.forFeature([ParkingSpot, ParkingArea, Reservation, User, ReservationHistory])],
  providers: [ParkingService],
  controllers: [ParkingController],
})
export class ParkingModule {}
