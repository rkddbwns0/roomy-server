import { ReservationsEntity } from '../../reservations/entities/reservations.entity';
import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
  UpdateDateColumn,
} from 'typeorm';

export enum MeetingRoomsStatus {
  AVAILABLE = 'available', // 사용 가능
  MAINTENCE = 'maintenance', // 사용 불가 (수리/점검 중)
}

@Entity('meeting_rooms')
@Unique(['name', 'floor'])
export class MeetingRoomsEntity {
  @PrimaryGeneratedColumn()
  id: number;

  // 회의실 이름
  @Column({ nullable: false })
  name: string;

  // 회의실 위치(층)
  @Column({ nullable: false })
  floor: string;

  // 회의실 수용 인원
  @Column({ nullable: false })
  capacity: number;

  // 회의실 상태 (사용 가능 여부)
  @Column({
    type: 'enum',
    enum: MeetingRoomsStatus,
    default: MeetingRoomsStatus.AVAILABLE,
  })
  status: MeetingRoomsStatus;

  // 회의실 정보 메타데이터 (예: 장비 목록, 크기 등)
  @Column({ type: 'jsonb' })
  metadata: JSON;

  // 회의실 상태 상세 설명 (예: 수리/점검 - 사용 불가인 경우에만 해당 내용 작성)
  @Column({ nullable: true })
  statusDetail: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;

  @ManyToOne(() => ReservationsEntity, (reservation) => reservation.roomId)
  reservations: ReservationsEntity;
}
