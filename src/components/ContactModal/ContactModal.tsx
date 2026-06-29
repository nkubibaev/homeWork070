import { Avatar, Box, Button, CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle, Typography } from "@mui/material";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import { useNavigate } from "react-router-dom";
import type { Contact } from "../../types";

interface Props {
    contact: Contact | null;
    open: boolean;
    deleteLoading: string | false;
    onClose: () => void;
    onDelete: (id: string) => void;
}

const ContactModal = ({
                          contact,
                          open,
                          deleteLoading,
                          onClose,
                          onDelete,
                      }: Props) => {
    const navigate = useNavigate();

    if (!contact) {
        return null;
    }

    const isDeleting = deleteLoading === contact.id;

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
            <DialogTitle>{contact.name}</DialogTitle>

            <DialogContent>
                <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
                    <Avatar src={contact.photo} sx={{ width: 130, height: 130 }} />

                    <Box>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
                            <PhoneIcon color="primary" />
                            <Typography>{contact.phone}</Typography>
                        </Box>

                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <EmailIcon color="primary" />
                            <Typography>{contact.email}</Typography>
                        </Box>
                    </Box>
                </Box>
            </DialogContent>

            <DialogActions>
                <Button onClick={() => navigate(`/contacts/${contact.id}/edit`)}>
                    Edit
                </Button>

                <Button
                    color="error"
                    disabled={isDeleting}
                    onClick={() => onDelete(contact.id)}
                    startIcon={
                        isDeleting ? (
                            <CircularProgress size={18} color="inherit" />
                        ) : null
                    }
                >
                    Delete
                </Button>

                <Button onClick={onClose}>Close</Button>
            </DialogActions>
        </Dialog>
    );
};

export default ContactModal;