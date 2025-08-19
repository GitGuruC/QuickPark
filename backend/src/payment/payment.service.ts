// services/payment.service.ts
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Sequelize } from 'sequelize-typescript';
import { Payment } from './payment.model';
import { QueryTypes } from 'sequelize';
import { ParkingSpot } from '../park/parkingspot.model';
import { ParkingArea } from '../park/parkingarea.model';

@Injectable()
export class PaymentService {
  constructor(@InjectModel(Payment) private paymentModel: typeof Payment, private sequelize: Sequelize) {}

  async createPayment(userId: number, parkingSpotId: number, amount: number) {
    console.log('Creating payment:', { userId, parkingSpotId, amount });
    
    try {
      const payment = await this.paymentModel.create({
        user_id: userId,
        parking_spot_id: parkingSpotId,
        amount,
        payment_time: new Date(),
      });
      console.log('Payment created:', payment);
      return payment;
    } catch (error) {
      console.error('Error creating payment:', error);
      throw new Error('Error creating payment');
    }
    
  }
  
  

  async getUserPayments(userId: number) {
    const payments = await this.sequelize.query(
      `SELECT 
        payments.id, 
        payments.user_id, 
        payments.parking_spot_id, 
        payments.amount, 
        payments.payment_time, 
        parking_areas.name AS parking_area_name
      FROM payments
      INNER JOIN parking_spot
        ON payments.parking_spot_id = parking_spot.id
      INNER JOIN parking_areas 
        ON parking_spot.parking_area_id = parking_areas.id
      WHERE payments.user_id = :userId
      ORDER BY payments.payment_time DESC`,
      {
        replacements: { userId },
        type: QueryTypes.SELECT,
      }
    );
    return payments;
  }
  

  async getUserAchievements(userId: number) {
    const [placeCountResult] = await this.sequelize.query<{ count: string }>(
      `SELECT COUNT(DISTINCT parking_spot_id) AS count
       FROM payments WHERE user_id = :userId`,
      {
        replacements: { userId },
        type: QueryTypes.SELECT,
      }
    );
  
    const [amountResult] = await this.sequelize.query<{ total: string }>(
      `SELECT SUM(amount) AS total
       FROM payments WHERE user_id = :userId`,
      {
        replacements: { userId },
        type: QueryTypes.SELECT,
      }
    );
  
    const placeCount = parseInt(placeCountResult.count || '0');
    const totalAmount = parseFloat(amountResult.total || '0');
  
    const achievements = {
      onePlace: placeCount >= 1,
      tenPlaces: placeCount >= 10,
      thirtyPlaces: placeCount >= 30,
      threeHours: totalAmount >= 300,   // по 100₽ за час
      fifteenHours: totalAmount >= 1500,
      fiftyHours: totalAmount >= 5000,
    };
  
    return {
      ...achievements,
      allAchievements: Object.values(achievements).every(Boolean),
    };
  }
  
}
