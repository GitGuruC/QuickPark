// controllers/payment.controller.ts
import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { PaymentService } from './payment.service';

@Controller('payments')
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) {}

  @Post('create')
  async create(
    @Body('user_id') user_id: number, 
    @Body('parking_spot_id') parking_spot_id: number, 
    @Body('amount') amount: number
  ) {
    console.log('Received data:', { user_id, parking_spot_id, amount });
    return this.paymentService.createPayment(user_id, parking_spot_id, amount);
  }
  

  @Get('user/:userId')
  async getUserPayments(@Param('userId') userId: number) {
    return this.paymentService.getUserPayments(userId);
  }

  @Get('achievements/:userId')
async getAchievements(@Param('userId') userId: number) {
  return this.paymentService.getUserAchievements(userId);
}

  
}
