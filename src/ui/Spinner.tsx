import { Box, CircularProgress } from "@mui/material";

const Spinner = () => {
    return (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
            <CircularProgress />
        </Box>
    );
};

export default Spinner;