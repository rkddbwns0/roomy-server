import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { MeetingRoomsEntity } from 'src/rooms/entites/meeting_rooms.entity';

export enum ReservationStatus {
  CONFIRMED = 'confirmed', // 예약 완료
  IN_USED = 'in_used', // 이용 중
  COMPLETED = 'completed', // 이용 완료
  CANCELLED = 'cancelled', // 예약 취소
}

@Entity('reservations')
export class ReservationsEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: false })
  roomId: number;

  @Column({ nullable: false })
  userId: number;

  // 이용 인원 (본인 포함)
  @Column({ nullable: false })
  personnel: number;

  // 이용 목적 (예: 회의, 세미나, 워크숍 등)
  @Column({ nullable: false })
  purpose: string;

  // 예약 상태
  @Column({ type: 'enum', enum: ReservationStatus })
  status: ReservationStatus;

  @Column({ nullable: false })
  startedAt: Date;

  @Column({ nullable: false })
  endedAt: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;

  @OneToMany(() => MeetingRoomsEntity, (room) => room.id)
  @JoinColumn({ name: 'roomId' })
  meeting_room: MeetingRoomsEntity;
}
