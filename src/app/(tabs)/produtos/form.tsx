import Button from "@/src/components/Button";
import Checkbox from "@/src/components/Checkbox";
import Input from "@/src/components/Input";
import { useAppDispatch } from "@/src/store";
import {
    createProductThunk,
    getProductThunk,
    updateProductThunk,
} from "@/src/store/produtos/thunks";
import {
    ProdutoSchema,
    produtoSchema,
} from "@/src/validations/produto.schema";

import { yupResolver } from "@hookform/resolvers/yup";
import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { Alert, ScrollView, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const FormProduto = () => {
    const dispatch = useAppDispatch();
    const { id } = useLocalSearchParams<{ id: string }>();

    const { control, handleSubmit, reset } = useForm<ProdutoSchema>({
        resolver: yupResolver(produtoSchema) as any,
        defaultValues: {
            nome: "",
            preco: "",
            ativo: true,
        },
    });

    const handleFormSubmit = (data: ProdutoSchema) => {
        if (id) {
            dispatch(updateProductThunk(data))
                .unwrap()
                .then(() => {
                    router.back();
                    Alert.alert("Sucesso", "Produto atualizado com sucesso");
                });
        } else {
            dispatch(createProductThunk(data))
                .unwrap()
                .then(() => {
                    router.back();
                    Alert.alert("Sucesso", "Produto criado com sucesso");
                });
        }
    };

    useEffect(() => {
        if (id) {
            dispatch(getProductThunk(Number(id)))
                .unwrap()
                .then((produto) => {
                    if (produto) {
                        reset({
                            id: produto.id,
                            nome: produto.nome,
                            preco: String(produto.preco),
                            ativo: produto.ativo ?? true,
                        });
                    } else {
                        router.back();
                        Alert.alert("Erro", "Produto não encontrado!");
                    }
                });
        }
    }, []);

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
                <Text style={styles.title}>Dados do Produto</Text>

                <Controller
                    control={control}
                    name="nome"
                    render={({ field: { onChange, value }, fieldState: { error } }) => (
                        <Input
                            placeholder="Nome do produto"
                            value={value}
                            onChangeText={onChange}
                            error={error?.message}
                        />
                    )}
                />

                <Controller
                    control={control}
                    name="preco"
                    render={({ field: { onChange, value }, fieldState: { error } }) => (
                        <Input
                            placeholder="Preço"
                            keyboardType="numeric"
                            value={value}
                            onChangeText={onChange}
                            error={error?.message}
                        />
                    )}
                />

                <Controller
                    control={control}
                    name="ativo"
                    render={({ field: { onChange, value } }) => (
                        <Checkbox value={value} onChange={onChange} label="Ativo" />
                    )}
                />

                <Button
                    onPress={handleSubmit(handleFormSubmit)}
                    style={{ marginTop: 16 }}
                    label={id ? "Salvar" : "Cadastrar"}
                />
            </ScrollView>
        </SafeAreaView>
    );
};

export default FormProduto;

const styles = StyleSheet.create({
    scroll: {
        paddingHorizontal: 16,
    },
    title: {
        fontSize: 22,
        fontWeight: "medium",
    },
    content: {
        gap: 10,
    },
});
