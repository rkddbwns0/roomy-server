import { Controller, Get, Param, Query } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiParam,
  ApiProperty,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import { AdminUsersService } from './admin-users.service';
import { AdminUsersListDto, UserOrder } from './dto/admin-users-list.dto';

@ApiTags('Admin-Users')
@ApiBearerAuth('access-token')
@Controller('admin/users')
export class AdminUsersController {
  constructor(private readonly adminUsersService: AdminUsersService) {}

  @ApiProperty({
    description: '유저 전체 조회',
  })
  @ApiQuery({
    name: 'page',
    required: false,
    description: '페이지 번호',
    example: 1,
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    description: '한 페이지당 데이터 갯수',
    example: 10,
  })
  @ApiQuery({
    name: 'searchQuery',
    required: false,
    description: '검색 키워드',
    example: '홍길동',
  })
  @ApiQuery({
    name: 'order',
    required: false,
    description: '정렬 순서',
    enum: UserOrder,
    example: UserOrder.DESC,
  })
  @Get()
  async findAll(@Query() query: AdminUsersListDto) {
    return this.adminUsersService.findAll(query);
  }

  @ApiProperty({
    description: '유저 상세 조회',
  })
  @ApiParam({
    name: 'id',
    description: '유저 ID',
    example: 1,
  })
  @Get(':id')
  async findOne(@Param('id') id: number) {
    return this.adminUsersService.findOne(+id);
  }
}
