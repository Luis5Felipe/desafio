import { db, schemas } from "@/src/database";
import { createAsyncThunk } from "@reduxjs/toolkit";
import {eq, InferInsertModel} from "drizzle-orm";
import { Alert } from "react-native";

export const listProductThunk = createAsyncThunk(
    "produtos/list",
    async (_, { rejectWithValue }) => {
        try {
            return await db.query.produto.findMany();
        } catch (error: any) {
            Alert.alert("Erro", error.message);
            throw rejectWithValue(error.message);
        }
    }
);

export const createProductThunk = createAsyncThunk(
    "produtos/create",
    async (data: { nome: string; preco: string }, { rejectWithValue }) => {
        try {
            await db.insert(schemas.produto).values({
                nome: data.nome,
                preco: Number(data.preco),
            });
        } catch (error: any) {
            Alert.alert("Erro", error.message);
            throw rejectWithValue(error.message);
        }
    }
);

export const deleteProductThunk = createAsyncThunk(
    "produtos/delete",
    async (id: number, { dispatch, rejectWithValue }) => {
        try {
            await db.delete(schemas.produto).where(eq(schemas.produto.id, id));
            dispatch(listProductThunk());
        } catch (error: any) {
            Alert.alert("Erro", error.message);
            throw rejectWithValue(error.message);
        }
    }
);


export const getProductThunk = createAsyncThunk(
    "produtos/get",
    async (id: number, { rejectWithValue }) => {
        try {
            return await db.query.produto.findFirst({
                where(fields, operators) {
                    return operators.eq(fields.id, id);
                },
            });
        } catch (error: unknown) {
            const message =
                error instanceof Error
                    ? error.message
                    : "Erro ao buscar produto";
            Alert.alert("Erro", message);
            throw rejectWithValue(message);
        }
    }
);

export const updateProductThunk = createAsyncThunk(
    "produtos/update",
    async (
        data: { id?: number; nome: string; preco: string; ativo?: boolean },
        { rejectWithValue }
    ) => {
        try {
            if (!data.id) {
                throw new Error("Id do produto não encontrado");
            }

            const productUpdated: InferInsertModel<typeof schemas.produto> = {
                id: data.id,
                nome: data.nome,
                preco: Number(data.preco),
                ativo: data.ativo ?? true,
            };

            await db
                .update(schemas.produto)
                .set(productUpdated)
                .where(eq(schemas.produto.id, data.id));

            return data;
        } catch (error: unknown) {
            const message =
                error instanceof Error
                    ? error.message
                    : "Erro ao atualizar produto";
            Alert.alert("Erro", message);
            throw rejectWithValue(message);
        }
    }
);

