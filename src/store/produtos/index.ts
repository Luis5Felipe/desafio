import { createSlice } from "@reduxjs/toolkit";
import {
    listProductThunk,
    createProductThunk,
    deleteProductThunk,
} from "./thunks";

interface ProdutoState {
    list: any[];
    loading: boolean;
}

const initialState: ProdutoState = {
    list: [],
    loading: false,
};

const produtoSlice = createSlice({
    name: "produtos",
    initialState,
    reducers: {},
    extraReducers(builder) {
        builder
            .addCase(listProductThunk.pending, (state) => {
                state.loading = true;
            })
            .addCase(listProductThunk.fulfilled, (state, action) => {
                state.loading = false;
                state.list = action.payload;
            })
            .addCase(listProductThunk.rejected, (state) => {
                state.loading = false;
            });
    },
});

export default produtoSlice.reducer;
