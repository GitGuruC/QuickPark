import { Column, Model, Table, ForeignKey, CreatedAt, UpdatedAt, BelongsTo } from 'sequelize-typescript';
import { ParkingSpot } from './parkingspot.model';
import { User } from 'src/user/user.model';

@Table({ tableName: 'reservations' })
export class Reservation extends Model {
  @ForeignKey(() => ParkingSpot)
  @Column
  parking_spot_id: number;

  @BelongsTo(() => ParkingSpot) // 👈 Эта строка важна
  parkingSpot: ParkingSpot;

  @ForeignKey(() => User)
  @Column({ allowNull: true })
  user_id: number;
  
  @BelongsTo(() => User)
  user: User;

  @Column
  reservation_time: number;

  @Column
  reservation_start_time: Date;

  @Column
  is_occupied: boolean;

  @CreatedAt
  @Column
  created_at: Date;

  @UpdatedAt
  @Column
  updated_at: Date;
}
