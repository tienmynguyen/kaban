/*
  Warnings:

  - Made the column `role` on table `userproject` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE `userproject` MODIFY `role` ENUM('OWNER', 'MEMBER') NOT NULL;
