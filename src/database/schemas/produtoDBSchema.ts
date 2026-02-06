import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const produto = sqliteTable("Produto", {
    id: integer("Id").primaryKey({ autoIncrement: true }),
    nome: text("Nome").notNull(),
    descricao: text("Descricao"),
    preco: integer("Preco").notNull(),
    ativo: integer("Ativo", { mode: "boolean" }).default(true)
});
