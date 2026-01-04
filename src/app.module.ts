import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from './databases/database.module';
import { UserModule } from './users/users.module';
import { MeetingRoomsModule } from './rooms/meeting_rooms.module';
import { ReservationsModule } from './reservations/reservations.module';
import { AdminModule } from './admin/admin.module';

@Module({
  imports: [
    // 데이터베이스 연결 모듈
    DatabaseModule,

    // 서비스 모듈
    UserModule,
    MeetingRoomsModule,
    ReservationsModule,

    // 관리자(admin) 모듈
    AdminModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
