import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MeetingRoomsEntity } from 'src/rooms/entites/meeting_rooms.entity';
import { IsNull, Repository } from 'typeorm';
import { AdminMeetingRoomsListDto } from './dto/admin-meeting-rooms-list.dto';
import { CreateMeetingRoomsDto } from './dto/create-meeting-rooms.dto';

@Injectable()
export class AdminMeetingRoomsService {
  constructor(
    @InjectRepository(MeetingRoomsEntity)
    private readonly meetingRoomsRepo: Repository<MeetingRoomsEntity>,
  ) {}

  // 회의실 전체 조회
  async findAll(query: AdminMeetingRoomsListDto) {
    const { page = 1, limit = 10, searchQuery, order } = query;
    const skip = (page - 1) * limit;

    const queryBuilder = this.meetingRoomsRepo
      .createQueryBuilder('meeting_room')
      .leftJoinAndSelect('meeting_room.reservations', 'reservation')
      .select([
        'meeting_room.id',
        'meeting_room.name',
        'meeting_room.floor',
        'meeting_room.capacity',
        'meeting_room.status',
        'meeting_room.createdAt',
        'COUNT(reservation.id) AS reservationCount',
      ]);

    if (searchQuery) {
      queryBuilder.where(
        ` meeting_room.name ILIKE : searchQuery
                 OR meeting_room.floor ILIKE :searchQuery`,
        {
          searchQuery: `%${searchQuery}%`,
        },
      );
    }

    if (order) {
      queryBuilder.orderBy('meeting_room.name', order);
    }

    const [meetingRooms, totalCount] = await queryBuilder
      .skip(skip)
      .limit(limit)
      .getManyAndCount();

    const totalPages = Math.ceil(totalCount / limit);

    return {
      meetingRooms,
      totalCount,
      totalPages,
      currentPage: page,
    };
  }

  // 회의실 상세 조회
  async findOne(id: number) {
    return this.meetingRoomsRepo.findOne({
      where: { id },
      relations: ['reservations'],
    });
  }

  // 회의실 생성
  async create(data: CreateMeetingRoomsDto) {
    try {
      const meetingRomm = await this.meetingRoomsRepo.findOne({
        where: { name: data.name, floor: data.floor, deletedAt: IsNull() },
      });

      if (meetingRomm) {
        throw new HttpException(
          '이미 생성된 회의실입니다.',
          HttpStatus.BAD_REQUEST,
        );
      }

      const newMeetingRoos = this.meetingRoomsRepo.create(data);

      return this.meetingRoomsRepo.save(newMeetingRoos);
    } catch (error) {
      console.error('create meeting room error', error);
      if (error instanceof HttpException) {
        throw error;
      }
    }
  }

  async update(id: number, UpdateMeetingRoomsDto) {
    try {
      const updateMeetingRoomsDto = {
        ...UpdateMeetingRoomsDto,
      };

      const meetingRoom = await this.meetingRoomsRepo.findOne({
        where: { id, deletedAt: IsNull() },
      });

      if (!meetingRoom) {
        throw new HttpException(
          '존재하지 않는 회의실입니다.',
          HttpStatus.NOT_FOUND,
        );
      }

      await this.meetingRoomsRepo.update(id, updateMeetingRoomsDto);

      return {
        success: true,
        message: '회의실 정보가 성공적으로 업데이트되었습니다.',
      };
    } catch (error) {
      console.error('update meeting room error', error);
      if (error instanceof HttpException) {
        throw error;
      }
    }
  }

  async remove(id: number) {
    try {
      const meetingRoom = await this.meetingRoomsRepo.findOne({
        where: { id, deletedAt: IsNull() },
      });

      if (!meetingRoom) {
        throw new HttpException(
          '존재하지 않는 회의실입니다.',
          HttpStatus.NOT_FOUND,
        );
      }

      await this.meetingRoomsRepo.softDelete(id);

      return {
        success: true,
        message: '회의실 정보가 성공적으로 삭제되었습니다.',
      };
    } catch (error) {
      console.error('remove meeting room error', error);
      if (error instanceof HttpException) {
        throw error;
      }
    }
  }
}
