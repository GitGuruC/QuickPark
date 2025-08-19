import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { ParkingSpot } from './parkingspot.model';
import { Reservation } from './reservation.model';
import { User } from 'src/user/user.model';
import { ParkingArea } from './parkingarea.model';
import { ReservationHistory } from './reservationhistory.model';

@Injectable()
export class ParkingService {
  constructor(
    @InjectModel(ParkingSpot) private parkingSpotModel: typeof ParkingSpot,
    @InjectModel(Reservation) private reservationModel: typeof Reservation,
    @InjectModel(ParkingArea) private parkingAreaModel: typeof ParkingArea,
    @InjectModel(ReservationHistory) private reservationHistoryModel: typeof ReservationHistory,
  ) {}

async getParkingSpots(parkingAreaId: number) {
  return this.parkingSpotModel.findAll({
    where: { parking_area_id: parkingAreaId },
    include: [
      {
        model: Reservation,
        include: [
          {
            model: User,
            attributes: ['id','car_number'],
          },
        ],
        required: false, // Получит парковки даже без резерваций
      },
    ],
    order: [['id', 'ASC']],
  });
}

async getAllParkingAreas() {
    return this.parkingAreaModel.findAll({
      order: [['id', 'ASC']],
    });
  }


async reserveSpot(spotId: number, reservationTime: number,  user_id: number, amount: number, parking_area_id:number) {
  const spot = await this.reservationModel.findByPk(spotId);


  if (!spot) {
    throw new Error('Парковочное место не найдено');
  }

  const now = new Date();

  await spot.update({
    is_occupied: true,
    user_id: user_id,
    reservation_time: reservationTime,
    reservation_start_time: now,
  });

  const endTime = new Date(now.getTime() + reservationTime * 60 * 1000); // ⏱ конец бронирования

  // ✅ Сохраняем в историю
  try {
    await this.reservationHistoryModel.create({
      user_id: user_id,
      parking_area_id: parking_area_id,
      parking_spot_id: spotId,
      start_time: now,
      end_time: endTime,
      total_price: amount,
      payment_status: 'paid',
      created_at: now,
    });
  } catch (err) {
    console.error('Ошибка при сохранении истории бронирования:', err);
  }

  setTimeout(async () => {
    await spot.update({
      is_occupied: false,
      user_id: null,
      reservation_time: 0,
      reservation_start_time: null,
    });
  }, reservationTime * 60 * 1000);

  return spot;
}



}
