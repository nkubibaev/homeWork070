import { Avatar, Card, CardContent, Typography } from "@mui/material";
import type { Contact } from "../../types";

interface Props {
    contact: Contact;
    onClick: (contact: Contact) => void;
}

const ContactItem = ({ contact, onClick }: Props) => {
    return (
        <Card
            onClick={() => onClick(contact)}
            sx={{
                mb: 2,
                cursor: "pointer",
                transition: "0.2s",
                "&:hover": {
                    boxShadow: 6,
                    transform: "scale(1.01)",
                },
            }}
        >
            <CardContent sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <Avatar src={contact.photo} sx={{ width: 70, height: 70 }} />

                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    {contact.name}
                </Typography>
            </CardContent>
        </Card>
    );
};

export default ContactItem;