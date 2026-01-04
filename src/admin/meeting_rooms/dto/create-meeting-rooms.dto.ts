import { ApiProperty } from '@nestjs/swagger';
import {
  IsEnum,
  IsJSON,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';
import { MeetingRoomsStatus } from 'src/rooms/entites/meeting_rooms.entity';

export class CreateMeetingRoomsDto {
  @ApiProperty({
    description: '회의실 이름',
    example: '회의실 A',
    nullable: false,
  })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({
    description: '회의실 위치(층수)',
    example: '3층',
    nullable: false,
  })
  @IsNotEmpty()
  @IsString()
  floor: string;

  @ApiProperty({
    description: '회의실 수용 인원',
    example: 10,
    nullable: false,
  })
  @IsNotEmpty()
  @IsNumber()
  capacity: number;

  @ApiProperty({
    description: '회의실 상태 (사용 가능 여부)',
    example: MeetingRoomsStatus.AVAILABLE,
    default: MeetingRoomsStatus.AVAILABLE,
    nullable: false,
  })
  @IsNotEmpty()
  @IsEnum(MeetingRoomsStatus)
  status: MeetingRoomsStatus.AVAILABLE;

  @ApiProperty({
    description: '회의실 세부 정보 (예: 장비 목록, 크기 등)',
    example: { equipment: ['프로젝터', '화이트보드'], size: '20평' },
    nullable: true,
  })
  @IsOptional()
  @IsJSON()
  metadata?: JSON;

  @ApiProperty({
    description: '회의실 상태 상세 설명',
    example: '현재 수리 중으로 사용이 불가합니다.',
    nullable: true,
  })
  @IsOptional()
  @IsString()
  statusDetail?: string;
}
