import { create } from "zustand";
import { axiosApi } from "../axiosApi";
import type { ApiContact, ApiContactList, Contact } from "../types";

interface ContactsState {
    contacts: Contact[];
    oneContact: Contact | null;
    loading: boolean;
    createLoading: boolean;
    updateLoading: boolean;
    deleteLoading: string | false;
    getContacts: () => Promise<void>;
    getOneContact: (id: string) => Promise<void>;
    createContact: (contact: ApiContact) => Promise<void>;
    updateContact: (id: string, contact: ApiContact) => Promise<void>;
    deleteContact: (id: string) => Promise<void>;
}

export const useContactStore = create<ContactsState>((set) => ({
    contacts: [],
    oneContact: null,
    loading: false,
    createLoading: false,
    updateLoading: false,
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

    getOneContact: async (id) => {
        set({ loading: true });

        try {
            const { data } = await axiosApi<ApiContact | null>(`/contacts/${id}.json`);

            if (data) {
                set({
                    oneContact: {
                        id,
                        ...data,
                    },
                });
            }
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

    updateContact: async (id, contact) => {
        set({ updateLoading: true });

        try {
            await axiosApi.put(`/contacts/${id}.json`, contact);
        } finally {
            set({ updateLoading: false });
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