import {configureStore} from "@reduxjs/toolkit";
import UserStoreReducer, {STORAGE_KEY as USER_STORAGE_KEY} from "./userStore"
import { persistReducer, persistStore } from "redux-persist";
import AsyncStorage from "@react-native-async-storage/async-storage";


const userPersistConfig = {
    key: USER_STORAGE_KEY,
    storage: AsyncStorage,
    whitelist: ["token", "user"],
    debug: true
};

const userPersistedReducer = persistReducer(userPersistConfig, UserStoreReducer);

export const store = configureStore({
    reducer: {
        userStore: userPersistedReducer
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [
                    "persist/PERSIST",
                    "persist/REHYDRATE",
                    "userStore/setUser",
                    "userStore/setToken",
                    "persist/PURGE"
                ],
            }
        })
})

export type StoreState = ReturnType<typeof store.getState>

export const persistor = persistStore(store);