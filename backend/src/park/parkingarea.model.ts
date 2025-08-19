import { HasMany, Column, Model, Table, ForeignKey } from 'sequelize-typescript';
import { Comment } from '../comments/comment.model';
import { User } from 'src/user/user.model';
@Table({ tableName: 'parking_areas', timestamps: false})
export class ParkingArea extends Model {
  @Column
  name: string;  // Название парковки, например "Парковка 1"

  @Column
  total_spots: number;  // Общее количество парковочных мест

  @Column
  available_spots: number;  // Доступные места на парковке
  @
  Column
  address: string;

  @HasMany(() => Comment)
  comments: Comment[];

  @ForeignKey(() => User)
  @Column
  user_id: number;
}
