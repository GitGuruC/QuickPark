import { HasMany,Column, Model, Table, CreatedAt, UpdatedAt } from 'sequelize-typescript';
import { Comment } from 'src/comments/comment.model';
import { Reservation } from 'src/park/reservation.model';

@Table({ tableName: 'users' }) 
export class User extends Model {
  @Column
  username: string;

  @Column
  email: string;

  @Column
  password: string;

  @Column
  car_number: string;

  @CreatedAt
  @Column({ field: 'created_at' })  // Указываем имя столбца в базе данных
  created_at: Date;

  @UpdatedAt
  @Column({ field: 'updated_at' })  // Указываем имя столбца в базе данных
  updated_at: Date;

  @HasMany(() => Comment)
    comments: Comment[];

  @HasMany(() => Reservation) // 👈 ДОБАВЬ ЭТУ СВЯЗЬ
  reservations: Reservation[];
}
