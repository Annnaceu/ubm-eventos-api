/*
  Warnings:

  - You are about to drop the column `email` on the `Inscricao` table. All the data
in the column will be lost.
  - You are about to drop the column `nome` on the `Inscricao` table. All the data in
the column will be lost.
  - A unique constraint covering the columns `[eventoId,usuarioId]` on the table
`Inscricao` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `usuarioId` to the `Inscricao` table without a default
value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "Inscricao_eventoId_email_key";

-- AlterTable
ALTER TABLE "Inscricao" DROP COLUMN "email",
DROP COLUMN "nome",
ADD COLUMN     "usuarioId" INTEGER NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Inscricao_eventoId_usuarioId_key" ON "Inscricao"("eventoId",
"usuarioId");

-- AddForeignKey
ALTER TABLE "Inscricao" ADD CONSTRAINT "Inscricao_usuarioId_fkey" FOREIGN KEY
("usuarioId") REFERENCES "Usuario"("id") ON DELETE CASCADE ON UPDATE CASCADE;
