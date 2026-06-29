import { Avatar, Card, CardContent, Typography } from "@mui/material";
import type { Contact } from "../../types";

interface Props {
    contact: Contact;
}

const ContactItem = ({ contact }: Props) => {
    return (
        <Card sx={{ mb: 2 }}>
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