import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { CommentService } from './comment.service';

@Controller('comments')
export class CommentController {
  constructor(private readonly commentService: CommentService) {}

  @Get()
  async getComments(@Query('parking_area_id') parkingAreaId: number) {
    return this.commentService.getCommentsByParkingAreaId(Number(parkingAreaId));
  }

  @Post()
  async addComment(@Body() body: { user_id: number; content: string; parking_area_id: number }) {
    return this.commentService.createComment(body.user_id, body.content, body.parking_area_id);
  }
}
