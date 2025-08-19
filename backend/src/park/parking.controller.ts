import { Controller, Get, Patch, Param, Body } from '@nestjs/common';
import { ParkingService } from './parking.service';

@Controller('parking')
export class ParkingController {
  constructor(private readonly parkingService: ParkingService, ){}

  @Get('first-parking')
  async getFirstParkingSpots() {
    return this.parkingService.getParkingSpots(1);
  }

  @Get('two-parking')
  async getTwoParkingSpots() {
    return this.parkingService.getParkingSpots(2);
  }

  @Get('tree-parking')
  async getTreeParkingSpots() {
    return this.parkingService.getParkingSpots(3);
  }

  @Get('infoparking')
  async getAll() {
    return this.parkingService.getAllParkingAreas();
  }

  @Patch('reserve/:id')
  async reserveSpot(@Param('id') id: number, @Body() body: { reservationTime: number, user_id: number, amount: number, parking_area_id:number}) {
    return this.parkingService.reserveSpot(id, body.reservationTime, body.user_id, body.amount, body.parking_area_id);
  }
}
