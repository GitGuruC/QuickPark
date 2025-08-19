import { Injectable } from '@nestjs/common';
import { Sequelize } from 'sequelize-typescript';
import { ReservationHistory } from './reservationhistory.model'; // путь поправь под себя
import { Op, QueryTypes } from 'sequelize';

@Injectable()
export class ReservationHistoryService {
  constructor(private sequelize: Sequelize) {}

  async getSummary(parkingAreaId: number) {
    const result = await this.sequelize.query(
      `
      SELECT 
        COUNT(*) AS total_reservations,
        COALESCE(SUM(total_price), 0) AS total_earnings
      FROM public.reservations_history
      WHERE parking_area_id = :parkingAreaId
      `,
      {
        replacements: { parkingAreaId },
        type: QueryTypes.SELECT,
      },
    );

    return result[0];
  }

  async getReservationsByDay(parkingAreaId: number) {
    const result = await this.sequelize.query(
      `
      WITH days AS (
        SELECT 1 AS day_order, 'Понедельник' AS day_name UNION ALL
        SELECT 2, 'Вторник' UNION ALL
        SELECT 3, 'Среда' UNION ALL
        SELECT 4, 'Четверг' UNION ALL
        SELECT 5, 'Пятница' UNION ALL
        SELECT 6, 'Суббота' UNION ALL
        SELECT 7, 'Воскресенье'
      ),
      reservations_per_day AS (
        SELECT 
          CASE 
            WHEN EXTRACT(DOW FROM start_time AT TIME ZONE 'UTC') = 1 THEN 'Понедельник'
            WHEN EXTRACT(DOW FROM start_time AT TIME ZONE 'UTC') = 2 THEN 'Вторник'
            WHEN EXTRACT(DOW FROM start_time AT TIME ZONE 'UTC') = 3 THEN 'Среда'
            WHEN EXTRACT(DOW FROM start_time AT TIME ZONE 'UTC') = 4 THEN 'Четверг'
            WHEN EXTRACT(DOW FROM start_time AT TIME ZONE 'UTC') = 5 THEN 'Пятница'
            WHEN EXTRACT(DOW FROM start_time AT TIME ZONE 'UTC') = 6 THEN 'Суббота'
            WHEN EXTRACT(DOW FROM start_time AT TIME ZONE 'UTC') = 0 THEN 'Воскресенье'
          END AS day_of_week,
          COUNT(*) AS reservations_count
        FROM public.reservations_history
        WHERE parking_area_id = :parkingAreaId
        GROUP BY day_of_week
      )
      SELECT 
        d.day_name,
        COALESCE(r.reservations_count, 0) AS reservations_count
      FROM days d
      LEFT JOIN reservations_per_day r ON d.day_name = r.day_of_week
      ORDER BY d.day_order;
      `,
      {
        replacements: { parkingAreaId },
        type: QueryTypes.SELECT,
      },
    );

    return result;
  }

  async getReservationsByMonth(parkingAreaId: number) {
    const result = await this.sequelize.query(
      `
      WITH months AS (
        SELECT 1 AS month_num, 'Январь' AS month_name UNION ALL
        SELECT 2, 'Февраль' UNION ALL
        SELECT 3, 'Март' UNION ALL
        SELECT 4, 'Апрель' UNION ALL
        SELECT 5, 'Май' UNION ALL
        SELECT 6, 'Июнь' UNION ALL
        SELECT 7, 'Июль' UNION ALL
        SELECT 8, 'Август' UNION ALL
        SELECT 9, 'Сентябрь' UNION ALL
        SELECT 10, 'Октябрь' UNION ALL
        SELECT 11, 'Ноябрь' UNION ALL
        SELECT 12, 'Декабрь'
      ),
      reservations_per_month AS (
        SELECT 
          EXTRACT(MONTH FROM start_time AT TIME ZONE 'UTC')::int AS month_num,
          COUNT(*) AS reservations_count
        FROM public.reservations_history
        WHERE parking_area_id = :parkingAreaId
          AND EXTRACT(YEAR FROM start_time AT TIME ZONE 'UTC') = EXTRACT(YEAR FROM now() AT TIME ZONE 'UTC')
        GROUP BY month_num
      )
      SELECT
        m.month_name,
        COALESCE(r.reservations_count, 0) AS reservations_count
      FROM months m
      LEFT JOIN reservations_per_month r ON m.month_num = r.month_num
      ORDER BY m.month_num;
      `,
      {
        replacements: { parkingAreaId },
        type: QueryTypes.SELECT,
      },
    );

    return result;
  }
}
