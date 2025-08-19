import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { ReservationHistory } from './reservationhistory.model';
import { ReservationHistoryService } from './reservationhistory.service';
import { ReservationHistoryController } from './reservationhistory.controller';

@Module({
  imports: [SequelizeModule.forFeature([ReservationHistory])],
  providers: [ReservationHistoryService],
  controllers: [ReservationHistoryController],
})
export class ReservationHistoryModule {}
