import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiParam,
  ApiProperty,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import { AdminMeetingRoomsService } from './admin-meeting-rooms.service';
import { AdminMeetingRoomsListDto } from './dto/admin-meeting-rooms-list.dto';
import { CreateMeetingRoomsDto } from './dto/create-meeting-rooms.dto';

@ApiTags('Admin-Meeting-Rooms')
@ApiBearerAuth('access-token')
@Controller('admin/meeting-rooms')
export class AdminMeetingRoomsController {
  constructor(
    private readonly adminMeetingRoomsService: AdminMeetingRoomsService,
  ) {}

  @ApiProperty({
    description: '회의실 전체 조회',
  })
  @ApiQuery({
    description: '페이지 번호',
    name: 'page',
    default: 1,
    example: 1,
  })
  @ApiQuery({
    description: '페이지 당 항목 수',
    name: 'limit',
    default: 10,
    example: 10,
  })
  @ApiQuery({
    description: '검색 키워드',
    name: 'searchQuery',
    example: '회의실 A',
  })
  @ApiQuery({
    description: '정렬 순서',
    name: 'order',
    enum: ['ASC', 'DESC'],
    example: 'ASC',
  })
  @Get()
  async findAll(@Query() query: AdminMeetingRoomsListDto) {
    return this.adminMeetingRoomsService.findAll(query);
  }

  @ApiProperty({
    description: '회의실 상세 조회',
  })
  @Get(':id')
  async findOne(@Param('id') id: number) {
    return this.adminMeetingRoomsService.findOne(+id);
  }

  @ApiProperty({
    description: '회의실 생성',
  })
  @ApiBody({
    description: '회의실 생성 데이터',
    type: CreateMeetingRoomsDto,
  })
  @Post()
  async create(@Body() data: CreateMeetingRoomsDto) {
    return this.adminMeetingRoomsService.create(data);
  }

  @ApiProperty({
    description: '회의실 정보 변경',
  })
  @ApiParam({
    name: 'id',
    description: '변경할 회의실 ID',
    example: 1,
  })
  @ApiBody({
    description: '회의실 변경 데이터',
    type: CreateMeetingRoomsDto,
  })
  @Put(':id')
  async update(@Param('id') id: number, @Body() data: CreateMeetingRoomsDto) {
    return this.adminMeetingRoomsService.update(+id, data);
  }

  @ApiProperty({
    description: '회의실 삭제',
  })
  @ApiParam({
    name: 'id',
    description: '삭제할 회의실 ID',
    example: 1,
  })
  @Delete(':id')
  async delete(@Param('id') id: number) {
    return this.adminMeetingRoomsService.remove(+id);
  }
}
