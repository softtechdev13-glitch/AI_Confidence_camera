import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToOne, JoinColumn } from 'typeorm';
import { Session } from '../../sessions/entities/session.entity';

@Entity('analysis_results')
export class AnalysisResult {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  sessionId: string;

  @OneToOne(() => Session, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'sessionId' })
  session: Session;

  @Column({ type: 'int' })
  overallScore: number;

  @Column({ type: 'int' })
  clarityScore: number;

  @Column({ type: 'int' })
  paceScore: number;

  @Column({ type: 'int' })
  fillerScore: number;

  @Column({ type: 'int' })
  structureScore: number;

  @Column({ type: 'int' })
  presenceScore: number;

  @Column({ type: 'text' })
  transcript: string;

  @Column({ type: 'json' })
  topStrengths: string[];

  @Column({ type: 'json' })
  topImprovements: string[];

  @Column({ type: 'json' })
  coachingDrills: string[];

  @CreateDateColumn()
  createdAt: Date;
}
