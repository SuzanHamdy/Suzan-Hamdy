import { Box, Container } from "@mui/material";

import { NavLink } from "react-router-dom";
import Social from "./Social";


const Footer = () => {
  return (
    <footer
      style={{
        height: "30vh",
marginTop: "40px",
        bottom: "0",
        right: "0",
        left: "0",
      }}
    >
     
      <Box
        sx={{
          backgroundColor: "#8d8a89ff",
          margin: "0",
          padding: "10px",
          boxShadow: "10px -20px 20px #8d8a89ff",
        }}
      >
        <Container sx={{ textAlign: "center", margin: "auto" }}>
          <Box sx={{ width: "400px", margin: "auto" }}>
            <Social />
          </Box>
          Designed and developed by <NavLink to="/">Suzan Hamdy</NavLink> &copy;
          2025
        </Container>
      </Box>
    </footer>
  );
};

export default Footer;
