import { Avatar, Box, Button, Card, CardContent, CircularProgress, TextField, Typography } from "@mui/material";
import { type ChangeEvent, type SubmitEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useContactStore } from "../../store/useContactStore";
import type { ApiContact } from "../../types";

const emptyContact: ApiContact = {
    name: "",
    phone: "",
    email: "",
    photo: "",
};

const ContactFormPage = () => {
    const navigate = useNavigate();

    const createLoading = useContactStore((state) => state.createLoading);
    const createContact = useContactStore((state) => state.createContact);

    const [contact, setContact] = useState<ApiContact>(emptyContact);

    const changeContact = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setContact((prevState) => ({
            ...prevState,
            [name]: value,
        }));
    };

    const submitForm = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        await createContact(contact);
        navigate("/");
    };

    return (
        <Card sx={{ maxWidth: 700, mx: "auto" }}>
            <CardContent>
                <Typography variant="h4" sx={{ mb: 3, fontWeight: 700 }}>
                    Add new contact
                </Typography>

                <Box component="form" onSubmit={submitForm}>
                    <TextField
                        fullWidth
                        required
                        label="Name"
                        name="name"
                        value={contact.name}
                        onChange={changeContact}
                        sx={{ mb: 2 }}
                    />

                    <TextField
                        fullWidth
                        required
                        label="Phone"
                        name="phone"
                        value={contact.phone}
                        onChange={changeContact}
                        sx={{ mb: 2 }}
                    />

                    <TextField
                        fullWidth
                        required
                        label="Email"
                        name="email"
                        value={contact.email}
                        onChange={changeContact}
                        sx={{ mb: 2 }}
                    />

                    <TextField
                        fullWidth
                        label="Photo URL"
                        name="photo"
                        value={contact.photo}
                        onChange={changeContact}
                        sx={{ mb: 3 }}
                    />

                    <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}>
                        <Typography>Photo preview:</Typography>
                        <Avatar src={contact.photo} sx={{ width: 100, height: 100 }} />
                    </Box>

                    <Box sx={{ display: "flex", gap: 2 }}>
                        <Button
                            type="submit"
                            variant="contained"
                            disabled={createLoading}
                            startIcon={
                                createLoading ? (
                                    <CircularProgress size={18} color="inherit" />
                                ) : null
                            }
                        >
                            Create
                        </Button>

                        <Button variant="outlined" onClick={() => navigate("/")}>
                            Cancel
                        </Button>
                    </Box>
                </Box>
            </CardContent>
        </Card>
    );
};

export default ContactFormPage;