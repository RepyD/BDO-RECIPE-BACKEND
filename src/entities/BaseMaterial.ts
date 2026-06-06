import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Icon } from './Icon';

/** Gathered / vendor items (not craftable recipes), e.g. saps, Spellbound Catalyst. */
@Entity({ name: 'base_materials' })
export class BaseMaterial {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 255, unique: true })
  name!: string;

  @Column({ name: 'icon_id', type: 'int', nullable: true })
  iconId!: number | null;

  @ManyToOne(() => Icon, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'icon_id' })
  icon!: Icon | null;

  /** How to obtain this material in-game (nullable until curated). */
  @Column({ type: 'text', nullable: true, name: 'acquisition_notes' })
  acquisitionNotes!: string | null;
}
