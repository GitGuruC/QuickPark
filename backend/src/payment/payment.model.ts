import { Column, Model, Table, ForeignKey } from 'sequelize-typescript';
import { User } from '../user/user.model';
import { ParkingSpot } from '../park/parkingspot.model';

@Table({ tableName: 'payments' })
export class Payment extends Model {
  
  @Column
  user_id: number;

  @Column
  parking_spot_id: number;

  @Column
  amount: number;

  @Column
  payment_time: Date;
}
