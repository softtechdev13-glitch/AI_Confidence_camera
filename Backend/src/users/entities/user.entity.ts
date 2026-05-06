import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true, nullable: true })
  email: string;

  @Column({ nullable: true })
  passwordHash: string;

  @Column({ nullable: true })
  googleId: string;

  @Column({ nullable: true })
  appleId: string;

  @Column({ default: false })
  isPremium: boolean;

  @Column({ default: 0 })
  freeSessionsUsed: number;

  @Column({ default: 0 })
  streak: number;

  @Column({ default: 0 })
  sessionsCompleted: number;

  @Column({ type: 'float', default: 0.0 })
  averageScore: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
