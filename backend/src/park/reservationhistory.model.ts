import { Column, Model, Table, ForeignKey, CreatedAt, UpdatedAt, BelongsTo } from 'sequelize-typescript';
import { User } from 'src/user/user.model';
import { ParkingArea } from './parkingarea.model';
import { ParkingSpot } from './parkingspot.model';


@Table({
  tableName: 'reservations_history',
  timestamps: true,    // если хотите сохранять createdAt
  updatedAt: false,    // отключаем updatedAt
  createdAt: 'created_at'  // если используете поле с именем created_at
})

export class ReservationHistory extends Model {
  @ForeignKey(() => User)
  @Column
  user_id: number;

  @ForeignKey(() => ParkingArea)
  @Column
  parking_area_id: number;

  @ForeignKey(() => ParkingSpot)
  @Column
  parking_spot_id: number;

  @Column
  start_time: Date;

  @Column
  end_time: Date;

  @Column
  total_price: number;

  @Column
  payment_status: string;

  @CreatedAt
  @Column
  created_at: Date;
}
