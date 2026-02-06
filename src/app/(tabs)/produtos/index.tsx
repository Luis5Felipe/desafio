import Box from "@/src/components/Box";
import Button from "@/src/components/Button";
import { useAppDispatch, useAppSelector } from "@/src/store";
import {
    deleteProductThunk,
    listProductThunk,
}from "@/src/store/produtos/thunks";
import { router, useFocusEffect } from "expo-router";
import React, { useCallback } from "react";
import {
    ActivityIndicator,
    Alert,
    FlatList,
    StyleSheet,
    Text,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Produtos = () => {
    const dispatch = useAppDispatch();
    const { loading, list } = useAppSelector((state) => state.produtos);

    useFocusEffect(
        useCallback(() => {
            dispatch(listProductThunk());
        }, [])
    );

    const handleRemove = (id: number) => {
        Alert.alert("Excluir", "Deseja excluir este produto?", [
            { text: "Sim", onPress: () => dispatch(deleteProductThunk(id)) },
            { text: "Não", style: "cancel" },
        ]);
    };

    if (loading) {
        return <ActivityIndicator />;
    }

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <Box flex={1} padding={16}>
                <Button
                    label="Novo Produto"
                    onPress={() => router.push("/produtos/form")}
                />

                {list.length === 0 ? (
                    <Text style={styles.emptyText}>Nenhum produto cadastrado</Text>
                ) : (
                    <FlatList
                        data={list}
                        contentContainerStyle={{ gap: 16, padding: 16 }}
                        renderItem={({ item }) => (
                            <Box>
                                <Text>{item.nome}</Text>
                                <Text>R$ {item.preco}</Text>
                                <Button label="Excluir" onPress={() => handleRemove(item.id)} />
                            </Box>
                        )}
                    />
                )}
            </Box>
        </SafeAreaView>
    );
};

export default Produtos;

const styles = StyleSheet.create({
    emptyText: {
        textAlign: "center",
        marginTop: 20,
        color: "#999",
    },
});
