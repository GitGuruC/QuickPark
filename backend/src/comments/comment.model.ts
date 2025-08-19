import { Column, Model, Table, ForeignKey,  BelongsTo } from 'sequelize-typescript';
import { ParkingArea } from '../park/parkingarea.model'; // путь исправь под свой
import { User } from 'src/user/user.model';

@Table({ tableName: 'comments',   timestamps: true,createdAt: false, updatedAt: false, })
export class Comment extends Model {
  @ForeignKey(() => User)
  @Column
  user_id: number;

  @Column
  content: string;

  @Column
  created_at: Date;

  @ForeignKey(() => ParkingArea)
  @Column
  parking_area_id: number;
  
   @BelongsTo(() => User)
  user: User;
  @BelongsTo(() => ParkingArea)
  parkingArea: ParkingArea;
}
