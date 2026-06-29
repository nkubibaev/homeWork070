import { Box, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import ContactItem from "../../components/ContactItem/ContactItem";
import ContactModal from "../../components/ContactModal/ContactModal";
import { useContactStore } from "../../store/useContactStore";
import type { Contact } from "../../types";
import Spinner from "../../ui/Spinner";

const ContactsPage = () => {
    const contacts = useContactStore((state) => state.contacts);
    const loading = useContactStore((state) => state.loading);
    const deleteLoading = useContactStore((state) => state.deleteLoading);
    const getContacts = useContactStore((state) => state.getContacts);
    const deleteContact = useContactStore((state) => state.deleteContact);

    const [selectedContact, setSelectedContact] = useState<Contact | null>(null);

    useEffect(() => {
        void getContacts();
    }, [getContacts]);

    const closeModal = () => {
        setSelectedContact(null);
    };

    const removeContact = async (id: string) => {
        await deleteContact(id);
        closeModal();
        await getContacts();
    };

    return (
        <Box>
            <Typography variant="h4" sx={{ mb: 3, fontWeight: 700 }}>
                Contacts
            </Typography>

            {loading ? (
                <Spinner />
            ) : (
                contacts.map((contact) => (
                    <ContactItem
                        key={contact.id}
                        contact={contact}
                        onClick={setSelectedContact}
                    />
                ))
            )}

            <ContactModal
                contact={selectedContact}
                open={Boolean(selectedContact)}
                deleteLoading={deleteLoading}
                onClose={closeModal}
                onDelete={removeContact}
            />
        </Box>
    );
};

export default ContactsPage;