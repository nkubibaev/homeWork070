import { Box, Typography } from "@mui/material";
import { useEffect } from "react";
import ContactItem from "../../components/ContactItem/ContactItem";
import { useContactStore } from "../../store/useContactStore";
import Spinner from "../../ui/Spinner";

const ContactsPage = () => {
    const contacts = useContactStore((state) => state.contacts);
    const loading = useContactStore((state) => state.loading);
    const getContacts = useContactStore((state) => state.getContacts);

    useEffect(() => {
        void getContacts();
    }, [getContacts]);

    return (
        <Box>
            <Typography variant="h4" sx={{ mb: 3, fontWeight: 700 }}>
                Contacts
            </Typography>

            {loading ? (
                <Spinner />
            ) : (
                contacts.map((contact) => (
                    <ContactItem key={contact.id} contact={contact} />
                ))
            )}
        </Box>
    );
};

export default ContactsPage;