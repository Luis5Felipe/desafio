import { integer, sqliteTable } from "drizzle-orm/sqlite-core";
import { cliente } from "./clienteDBSchema";
import { produto } from "./produtoDBSchema";

export const clienteProduto = sqliteTable("ClienteProduto", {
    id: integer("Id").primaryKey({ autoIncrement: true }),

    clienteId: integer("ClienteId")
        .notNull()
        .references(() => cliente.id),

    produtoId: integer("ProdutoId")
        .notNull()
        .references(() => produto.id),
});
