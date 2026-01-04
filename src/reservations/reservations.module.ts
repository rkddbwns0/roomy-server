import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReservationsEntity } from './entities/reservations.entity';
import { MeetingRoomsEntity } from 'src/rooms/entites/meeting_rooms.entity';
import { UsersEntity } from 'src/users/entities/users.entity';
import { ReservationController } from './reservations.controller';
import { ReservationsService } from './reservations.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ReservationsEntity,
      MeetingRoomsEntity,
      UsersEntity,
    ]),
  ],
  controllers: [ReservationController],
  providers: [ReservationsService],
  exports: [ReservationsService],
})
export class ReservationsModule {}
