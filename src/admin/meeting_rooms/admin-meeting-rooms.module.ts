import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MeetingRoomsEntity } from 'src/rooms/entites/meeting_rooms.entity';
import { AdminMeetingRoomsService } from './admin-meeting-rooms.service';
import { AdminMeetingRoomsController } from './admin-meeting-rooms.controller';

@Module({
  imports: [TypeOrmModule.forFeature([MeetingRoomsEntity])],
  controllers: [AdminMeetingRoomsController],
  providers: [AdminMeetingRoomsService],
  exports: [AdminMeetingRoomsService],
})
export class AdminMeetingRoomsModule {}
