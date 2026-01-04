import { Module } from '@nestjs/common';
import { AdminUsersModule } from './users/admin-users.module';
import { AdminMeetingRoomsModule } from './meeting_rooms/admin-meeting-rooms.module';

@Module({
  imports: [AdminUsersModule, AdminMeetingRoomsModule],
})
export class AdminModule {}
