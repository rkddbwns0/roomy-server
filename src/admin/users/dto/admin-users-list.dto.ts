import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, Min } from 'class-validator';

export enum UserOrder {
  'DESC' = 'DESC',
  'ASC' = 'ASC',
}
export class AdminUsersListDto {
  @ApiPropertyOptional({
    description: '페이지 번호',
    example: 1,
    default: 1,
  })
  @IsOptional()
  @Min(1)
  page?: number = 1;

  @ApiPropertyOptional({
    description: '한 페이지당 데이터 갯수',
    example: 10,
    default: 10,
  })
  @IsOptional()
  @Min(10)
  limit?: number = 10;

  @ApiPropertyOptional({
    description: '검색 키워드',
    example: '홍길동',
  })
  @IsOptional()
  @IsString()
  searchQuery?: string;

  @ApiPropertyOptional({
    description: '정렬 순서',
    example: UserOrder,
    enum: UserOrder,
    default: 'DESC',
  })
  @IsOptional()
  @IsString()
  order?: UserOrder;
}
