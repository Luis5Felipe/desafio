CREATE TABLE `ClienteProduto` (
	`Id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`ClienteId` integer NOT NULL,
	`ProdutoId` integer NOT NULL,
	FOREIGN KEY (`ClienteId`) REFERENCES `Cliente`(`Id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`ProdutoId`) REFERENCES `Produto`(`Id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `Produto` (
	`Id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`Nome` text NOT NULL,
	`Descricao` text,
	`Preco` integer NOT NULL,
	`Ativo` integer DEFAULT true
);
