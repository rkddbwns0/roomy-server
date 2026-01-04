import { Injectable } from '@nestjs/common';
import { AdminUsersListDto } from './dto/admin-users-list.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { UsersEntity } from 'src/users/entities/users.entity';
import { Repository } from 'typeorm';

@Injectable()
export class AdminUsersService {
  constructor(
    @InjectRepository(UsersEntity)
    private readonly usersRepo: Repository<UsersEntity>,
  ) {}

  // 유저 전체 조회
  async findAll(query: AdminUsersListDto) {
    const { page = 1, limit = 10, searchQuery, order } = query;
    const skip = (page - 1) * limit;

    const queryBuilder = this.usersRepo
      .createQueryBuilder('user')
      .leftJoin('user.reservations', 'reservation')
      .select([
        'user.id',
        'user.name',
        'user.email',
        'user.phone',
        'user.createdAt',
        'COUNT(reservation.id) AS reservationCount',
      ]);

    if (searchQuery) {
      queryBuilder.where(
        ` user.name ILIKE : searchQuery
             OR user.email ILIKE :searchQuery
             OR user.phone ILIKE :searchQuery`,
        {
          searchQuery: `%${searchQuery}%`,
        },
      );
    }

    if (order) {
      queryBuilder.orderBy('user.createdAt', order);
    }

    const [users, totalCount] = await queryBuilder
      .skip(skip)
      .limit(limit)
      .getManyAndCount();

    const totalPages = Math.ceil(totalCount / limit);

    return {
      users,
      totalCount,
      totalPages,
      currentPage: page,
    };
  }

  // 유저 상세 조회
  async findOne(id: number) {
    return this.usersRepo.findOne({
      where: { id },
      relations: ['reservations'],
    });
  }
}
