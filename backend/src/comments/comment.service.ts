import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Comment } from './comment.model';
import { ParkingArea } from 'src/park/parkingarea.model';
import { User } from 'src/user/user.model';
@Injectable()
export class CommentService {
  constructor(
    @InjectModel(Comment)
    private commentModel: typeof Comment,
  ) {}

  async getCommentsByParkingAreaId(parking_area_id: number): Promise<Comment[]> {
    return this.commentModel.findAll({
      where: { parking_area_id },
      include: [{ model: ParkingArea },
                { model: User, attributes: ['id', 'username'] },
      ],
      order: [['created_at', 'DESC']],
    });
  }

  async createComment(user_id: number, content: string, parking_area_id: number): Promise<Comment> {
    return this.commentModel.create({
      user_id,
      content,
      created_at: new Date(),
      parking_area_id,
    });
  }
}
