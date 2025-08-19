import { Controller, Get, Query } from '@nestjs/common';
import { ReservationHistory } from './reservationhistory.model';
import { ReservationHistoryService } from './reservationhistory.service';

@Controller('statistics')
export class ReservationHistoryController {
  constructor(private readonly statisticsService: ReservationHistoryService) {}

  @Get('summary')
  getSummary(@Query('parking_area_id') parkingAreaId: string) {
    return this.statisticsService.getSummary(Number(parkingAreaId));
  }

  @Get('days')
  getByDay(@Query('parking_area_id') parkingAreaId: string) {
    return this.statisticsService.getReservationsByDay(Number(parkingAreaId));
  }

  @Get('months')
  getByMonth(@Query('parking_area_id') parkingAreaId: string) {
    return this.statisticsService.getReservationsByMonth(Number(parkingAreaId));
  }
}
