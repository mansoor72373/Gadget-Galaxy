import { MigrationInterface, QueryRunner } from 'typeorm';
export class ProductReviews1710000004000 implements MigrationInterface {
  name = 'ProductReviews1710000004000';
  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE TABLE "product_reviews" ("id" SERIAL NOT NULL, "product_id" integer NOT NULL, "customer_id" integer NOT NULL, "customer_name" character varying(120) NOT NULL, "order_id" integer NOT NULL, "rating" integer NOT NULL, "title" character varying(120), "body" text, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_product_reviews_id" PRIMARY KEY ("id"))`);
    await queryRunner.query(`CREATE UNIQUE INDEX "uq_product_reviews_customer_product" ON "product_reviews" ("customer_id", "product_id")`);
    await queryRunner.query(`CREATE INDEX "idx_product_reviews_product_created" ON "product_reviews" ("product_id", "created_at")`);
    await queryRunner.query(`ALTER TABLE "product_reviews" ADD CONSTRAINT "FK_product_reviews_product" FOREIGN KEY ("product_id") REFERENCES "products"("id") ON DELETE CASCADE`);
    await queryRunner.query(`ALTER TABLE "product_reviews" ADD CONSTRAINT "FK_product_reviews_customer" FOREIGN KEY ("customer_id") REFERENCES "users"("id") ON DELETE CASCADE`);
    await queryRunner.query(`ALTER TABLE "product_reviews" ADD CONSTRAINT "FK_product_reviews_order" FOREIGN KEY ("order_id") REFERENCES "orders"("id") ON DELETE CASCADE`);
  }
  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "product_reviews" DROP CONSTRAINT "FK_product_reviews_order"`);
    await queryRunner.query(`ALTER TABLE "product_reviews" DROP CONSTRAINT "FK_product_reviews_customer"`);
    await queryRunner.query(`ALTER TABLE "product_reviews" DROP CONSTRAINT "FK_product_reviews_product"`);
    await queryRunner.query(`DROP TABLE "product_reviews"`);
  }
}
