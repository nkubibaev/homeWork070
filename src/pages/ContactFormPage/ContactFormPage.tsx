import { Avatar, Box, Button, Card, CardContent, CircularProgress, TextField, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { type ChangeEvent, type SubmitEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useContactStore } from "../../store/useContactStore";
import type { ApiContact } from "../../types";

const emptyContact: ApiContact = {
    name: "",
    phone: "",
    email: "",
    photo: "",
};

const ContactFormPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const oneContact = useContactStore((state) => state.oneContact);
    const createLoading = useContactStore((state) => state.createLoading);
    const updateLoading = useContactStore((state) => state.updateLoading);
    const getOneContact = useContactStore((state) => state.getOneContact);
    const createContact = useContactStore((state) => state.createContact);
    const updateContact = useContactStore((state) => state.updateContact);

    const [contact, setContact] = useState<ApiContact>(emptyContact);

    const isEdit = Boolean(id);
    const buttonLoading = createLoading || updateLoading;

    useEffect(() => {
        if (id) {
            void getOneContact(id);
        }
    }, [id, getOneContact]);

    useEffect(() => {
        if (isEdit && oneContact) {
            setContact({
                name: oneContact.name,
                phone: oneContact.phone,
                email: oneContact.email,
                photo: oneContact.photo,
            });
        }
    }, [isEdit, oneContact]);

    const changeContact = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setContact((prevState) => ({
            ...prevState,
            [name]: value,
        }));
    };

    const submitForm = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (isEdit && id) {
            await updateContact(id, contact);
        } else {
            await createContact(contact);
        }

        navigate("/");
    };

    return (
        <Card sx={{
            maxWidth: 700,
            mx: "auto",
            borderRadius: 4,
            boxShadow: 6,
        }}>
            <CardContent>
                <Typography variant="h4" sx={{ mb: 3, fontWeight: 700 }}>
                    {isEdit ? "Edit contact" : "Add new contact"}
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
                            disabled={buttonLoading}
                            startIcon={
                                buttonLoading ? (
                                    <CircularProgress size={18} color="inherit" />
                                ) : null
                            }
                        >
                            {isEdit ? "Save" : "Create"}
                        </Button>

                        <Button variant="outlined" onClick={() => navigate("/")}>
                            Back
                        </Button>
                    </Box>
                </Box>
            </CardContent>
        </Card>
    );
};

export default ContactFormPage;