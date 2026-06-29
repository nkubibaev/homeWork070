import { AppBar, Button, Toolbar, Typography } from "@mui/material";
import { NavLink } from "react-router-dom";

const Header = () => {
    return (
        <AppBar position="static">
            <Toolbar>
                <Typography
                    component={NavLink}
                    to="/"
                    variant="h5"
                    sx={{
                        flexGrow: 1,
                        color: "inherit",
                        textDecoration: "none",
                        fontWeight: 700,
                    }}
                >
                    Contacts
                </Typography>

                <Button color="inherit" component={NavLink} to="/contacts/new">
                    Add new contact
                </Button>
            </Toolbar>
        </AppBar>
    );
};

export default Header;