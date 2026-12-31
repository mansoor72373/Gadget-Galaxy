import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';
import type { UserRole } from '../shared/auth';

@Entity({ name: 'users' })
export class UserEntity {
  @PrimaryGeneratedColumn() id!: number;
  @Column({ type: 'varchar', length: 180, unique: true }) email!: string;
  @Column({ name: 'display_name', type: 'varchar', length: 120 }) displayName!: string;
  @Column({ name: 'password_hash', type: 'varchar', length: 250, select: false }) passwordHash!: string;
  @Column({ type: 'varchar', length: 20, default: 'customer' }) role!: UserRole;
  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' }) createdAt!: Date;
}
