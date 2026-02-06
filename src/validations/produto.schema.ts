import * as Yup from "yup";

export const produtoSchema = Yup.object({
    id: Yup.number().optional(),
    nome: Yup.string().required("O nome do produto é obrigatório"),
    preco: Yup.string()
        .required("O preço é obrigatório")
        .matches(/^\d+(\.\d{1,2})?$/, "Preço inválido"),
    ativo: Yup.boolean().required().default(true),
}).required();

export type ProdutoSchema = Yup.InferType<typeof produtoSchema>;