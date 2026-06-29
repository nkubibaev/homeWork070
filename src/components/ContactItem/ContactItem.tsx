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
                borderRadius: 3,
                cursor: "pointer",
                transition: ".25s",
                boxShadow: 2,

                "&:hover": {
                    transform: "translateY(-3px)",
                    boxShadow: 8,
                },
            }}
        >
            <CardContent sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <Avatar src={contact.photo} sx={{ width: 75, height: 75 }} />

                <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                    {contact.name}
                </Typography>
            </CardContent>
        </Card>
    );
};

export default ContactItem;