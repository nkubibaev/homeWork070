import { create } from "zustand";
import { axiosApi } from "../axiosApi";
import type { ApiContact, ApiContactList, Contact } from "../types";

interface ContactsState {
    contacts: Contact[];
    loading: boolean;
    createLoading: boolean;
    deleteLoading: string | false;
    getContacts: () => Promise<void>;
    createContact: (contact: ApiContact) => Promise<void>;
    deleteContact: (id: string) => Promise<void>;
}

export const useContactStore = create<ContactsState>((set) => ({
    contacts: [],
    loading: false,
    createLoading: false,
    deleteLoading: false,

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

    createContact: async (contact) => {
        set({ createLoading: true });

        try {
            await axiosApi.post("/contacts.json", contact);
        } finally {
            set({ createLoading: false });
        }
    },

    deleteContact: async (id) => {
        set({ deleteLoading: id });

        try {
            await axiosApi.delete(`/contacts/${id}.json`);
        } finally {
            set({ deleteLoading: false });
        }
    },
}));