import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export enum MeetingRoomsOrder {
  'DESC' = 'DESC',
  'ASC' = 'ASC',
}

export class AdminMeetingRoomsListDto {
  @ApiPropertyOptional({
    description: '페이지 번호',
    example: 1,
    default: 1,
  })
  @IsOptional()
  @IsNumber()
  @Min(1)
  page?: number = 1;

  @ApiPropertyOptional({
    description: '한 페이지당 데이터 갯수',
    example: 10,
    default: 10,
  })
  @IsOptional()
  @IsNumber()
  @Min(10)
  limit?: number = 10;

  @ApiPropertyOptional({
    description: '정렬 순서',
    example: MeetingRoomsOrder,
    enum: MeetingRoomsOrder,
    default: MeetingRoomsOrder.DESC,
  })
  @IsOptional()
  @IsEnum(MeetingRoomsOrder)
  order?: MeetingRoomsOrder;

  @ApiPropertyOptional({
    description: '검색 키워드',
    example: '회의실 A',
  })
  @IsOptional()
  @IsString()
  searchQuery?: string;
}
