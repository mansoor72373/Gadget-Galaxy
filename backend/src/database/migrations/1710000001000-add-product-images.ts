import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddProductImages1710000001000 implements MigrationInterface {
  name = 'AddProductImages1710000001000';

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query("ALTER TABLE products ADD COLUMN images text[] NOT NULL DEFAULT ARRAY[]::text[]");
    await queryRunner.query('UPDATE products SET images = ARRAY[image] WHERE cardinality(images) = 0');
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('ALTER TABLE products DROP COLUMN IF EXISTS images');
  }
}
