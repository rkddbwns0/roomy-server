import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNumber, IsOptional, IsString } from 'class-validator';
import { MeetingRoomsStatus } from 'src/rooms/entites/meeting_rooms.entity';

export class UpdateMeetingRoomsDto {
  @ApiProperty({
    description: '회의실 이름',
    example: '회의실 A',
    nullable: true,
  })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty({
    description: '회의실 수용 인원',
    example: 10,
    nullable: true,
  })
  @IsOptional()
  @IsNumber()
  capacity?: number;

  @ApiProperty({
    description: '회의실 상태',
    enum: MeetingRoomsStatus,
    example: MeetingRoomsStatus.AVAILABLE,
    nullable: true,
  })
  @IsOptional()
  @IsEnum(MeetingRoomsStatus)
  status?: MeetingRoomsStatus;

  @ApiProperty({
    description: '회의실 상태 상세 설명',
    example: '프로젝터 고장으로 인해 사용 불가',
    nullable: true,
  })
  @IsOptional()
  @IsString()
  statusDetail?: string;

  @ApiProperty({
    description: '회의실 세부 정보 (예: 장비 목록, 크기 등)',
    example: { equipment: ['프로젝터', '화이트보드'], size: '20평' },
    nullable: true,
  })
  @IsOptional()
  @IsString()
  metadata?: JSON;
}
