import { Column, Model, Table, ForeignKey, CreatedAt, UpdatedAt, HasMany } from 'sequelize-typescript';
import { ParkingArea } from './parkingarea.model';
import { Reservation } from './reservation.model';

@Table({ tableName: 'parking_spot' })
export class ParkingSpot extends Model {
  @Column
  spot_number: number;

  @ForeignKey(() => ParkingArea)
  @Column
  parking_area_id: number;

  @CreatedAt
  @Column
  created_at: Date;

  @UpdatedAt
  @Column
  updated_at: Date;

  // 👇 Добавь эту строку
  @HasMany(() => Reservation)
  reservations: Reservation[];
}
