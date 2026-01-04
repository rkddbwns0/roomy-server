import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MeetingRoomsEntity } from './entites/meeting_rooms.entity';
import { RoomsController } from './meeting_rooms.controller';
import { RoomsService } from './meeting_rooms.service';

@Module({
  imports: [TypeOrmModule.forFeature([MeetingRoomsEntity])],
  controllers: [RoomsController],
  providers: [RoomsService],
  exports: [RoomsService],
})
export class MeetingRoomsModule {}
