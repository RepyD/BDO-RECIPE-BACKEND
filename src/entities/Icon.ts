import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

/** Optional image URL for UI; FK from recipes and base materials. */
@Entity({ name: 'icons' })
export class Icon {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 2048, nullable: true, name: 'image_url' })
  imageUrl!: string | null;

  /** Web path prefix, e.g. `/icons/` — combined with `fileName` when both set. */
  @Column({ type: 'varchar', length: 512, nullable: true, name: 'folder_path' })
  folderPath!: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true, name: 'file_name' })
  fileName!: string | null;
}
