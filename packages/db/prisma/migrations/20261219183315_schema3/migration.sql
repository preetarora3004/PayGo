/*
  Warnings:

  - A unique constraint covering the columns `[idempotentKey]` on the table `Transaction` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `idempotentKey` to the `Transaction` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Transaction" ADD COLUMN     "idempotentKey" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Transaction_idempotentKey_key" ON "Transaction"("idempotentKey");
