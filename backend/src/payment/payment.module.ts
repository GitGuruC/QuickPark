import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Payment } from './payment.model';
import { PaymentService } from './payment.service';
import { PaymentController } from './payment.controller';
import { User } from '../user/user.model';
import { ParkingSpot } from '../park/parkingspot.model';

@Module({
  imports: [
    SequelizeModule.forFeature([Payment, User, ParkingSpot]),
  ],
  providers: [PaymentService],
  controllers: [PaymentController],
})
export class PaymentModule {}
