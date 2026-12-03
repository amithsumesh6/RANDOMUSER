
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Fetch Random User API
export const fetchRandomUser = createAsyncThunk(
    'users/fetchRandomUser',
    async () => {
        const response = await fetch('https://randomuser.me/api/');

        if (!response.ok) {
            throw new Error('Failed to fetch user');
        }

        const data = await response.json();

        return data.results[0];
    }
);

const initialState = {
    users: [],
    savedUsers: [],
    loading: false,
    error: null
};

const userSlice = createSlice({
    name: 'users',
    initialState,

    reducers: {

        saveUser: (state, action) => {
            const exists = state.savedUsers.find(
                (user) => user.login.uuid === action.payload.login.uuid
            );

            if (!exists) {
                state.savedUsers.push(action.payload);
            }
        },

        removeUser: (state, action) => {
            state.savedUsers = state.savedUsers.filter(
                (user) => user.login.uuid !== action.payload
            );
        },

        clearUsers: (state) => {
            state.users = [];
        }
    },

    extraReducers: (builder) => {

        builder
            .addCase(fetchRandomUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(fetchRandomUser.fulfilled, (state, action) => {
                state.loading = false;
                state.users.push(action.payload);
            })

            .addCase(fetchRandomUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            });
    }
});

export const {
    saveUser,
    removeUser,
    clearUsers
} = userSlice.actions;

export default userSlice.reducer;
