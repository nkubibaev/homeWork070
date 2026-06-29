import { create } from "zustand";
import { axiosApi } from "../axiosApi";
import type { ApiContactList, Contact } from "../types";

interface ContactsState {
    contacts: Contact[];
    loading: boolean;
    getContacts: () => Promise<void>;
}

export const useContactStore = create<ContactsState>((set) => ({
    contacts: [],
    loading: false,

    getContacts: async () => {
        set({ loading: true });

        try {
            const { data } = await axiosApi<ApiContactList | null>("/contacts.json");

            const contacts: Contact[] = data
                ? Object.keys(data).map((key) => ({
                    id: key,
                    ...data[key],
                }))
                : [];

            set({ contacts });
        } finally {
            set({ loading: false });
        }
    },
}));