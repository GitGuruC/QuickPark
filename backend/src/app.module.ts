import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { ParkingModule } from './park/parking.module';
import { PaymentModule } from './payment/payment.module';
import { CommentModule } from './comments/comment.module';
import { ReservationHistoryModule } from './park/reservationhistory.module';
@Module({
  imports: [
    SequelizeModule.forRoot({
    dialect: 'postgres',
    host: 'localhost',
    port: 5432,
    username: 'postgres',
    password: '123',
    database: 'QuickPark',
    models: [],
    autoLoadModels: true,
    synchronize: true,
  }),
  UserModule, 
  ParkingModule,
  PaymentModule,
  CommentModule,
  ReservationHistoryModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
