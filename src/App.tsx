import { Container } from "@mui/material";
import { Route, Routes } from "react-router-dom";
import Header from "./components/Header/Header";
import ContactsPage from "./pages/ContactsPage/ContactsPage";
import ContactFormPage from "./pages/ContactFormPage/ContactFormPage";

const App = () => {
    return (
        <>
            <Header />
            <Container sx={{ mt: 4 }}>
                <Routes>
                    <Route path="/" element={<ContactsPage />} />
                    <Route path="/contacts/new" element={<ContactFormPage />} />
                    <Route path="/contacts/:id/edit" element={<ContactFormPage />} />
                </Routes>
            </Container>
        </>
    );
};

export default App;