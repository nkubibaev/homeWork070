import { AppBar, Button, Toolbar, Typography } from "@mui/material";
import { NavLink } from "react-router-dom";

const Header = () => {
    return (
        <AppBar
            position="static"
            color="inherit"
            elevation={2}
            sx={{
                mb: 4,
                width: "100%"
            }}
        >
            <Toolbar>
                <Typography
                    component={NavLink}
                    to="/"
                    variant="h4"
                    sx={{
                        flexGrow: 1,
                        fontWeight: "bold",
                        textDecoration: "none",
                        color: "primary.main",
                    }}
                >
                    Contacts
                </Typography>

                <Button
                    variant="contained"
                    component={NavLink}
                    to="/contacts/new"
                >
                    Add new contact
                </Button>
            </Toolbar>
        </AppBar>
    );
};

export default Header;