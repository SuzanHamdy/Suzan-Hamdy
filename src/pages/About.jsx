

import {
  Box,
  Container,
  Stack,
  Typography,
  useTheme,
  Button,
} from "@mui/material";

import { TypeAnimation } from "react-type-animation";
import Lottie from "lottie-react";
import cvFile from "../assets/RenderCV.pdf";
import animt from "../animation/Animation - 1751037118659.json";

import Social from "../component/Social";
import { LuDownload } from "react-icons/lu";

const About = () => {
  const theme = useTheme();

  const button = {
    width: "200px",
    height: "40px",
    mt: 2,
    overflow: "hidden",
    border: `1px solid ${theme.palette.text.main}`,
    borderRadius: "20px",
    color: theme.palette.text.main,
    transition: "0.3s",
    background: "transparent",
    position: "relative",

    "&::before": {
      content: '""',
      position: "absolute",
      transform: "translateX(100%)",
      inset: 0,
      background: "linear-gradient(210.41deg, #fa5042 1.14%, #ffa739 100.75%)",
      transition: "0.3s",
      borderRadius: "inherit",
    },

    "&:hover::before": {
      transform: "translateX(0)",
    },
  };

  const buttonIcon = {
    position: "absolute",
    inset: "-1px -1px -1px auto",
    p: 1,
    borderRadius: "50%",
    aspectRatio: "1/1",
    zIndex: 1,
    display: "grid",
    placeItems: "center",
    background: "#fa5042",
  };

  return (
    <Container sx={{ my: "20px" }}>
      <Stack
        direction={{ xs: "column", sm: "column", md: "row" }}
        height={{ xs: "auto", sm: "auto", md: "60vh" }}
        spacing={4}
        alignItems="center"
      >
        <Box sx={{ flex: 1, width: "100%" }}>
          <Box
            sx={{
              position: "relative",
              width: "max-content",
              maxWidth: "100%",
              my: "20px",
              fontSize: "1.2em",
              backgroundColor: "#3c3f45",
              color: "white",
              padding: "10px 30px",
              borderRadius: "30px",
              border: "2px solid #f48915",
              overflow: "hidden",
              transition: "all 0.3s ease-in-out",
              zIndex: 1,
            }}
          >
            <Typography
              component="div"
              variant="h6"
              sx={{
                fontSize: { xs: ".7em", sm: "1.25em" },
                wordSpacing: "5px",
                letterSpacing: "2px",
              }}
            >
              I'm Suzan Hamdy Abd Elaziz
            </Typography>

            <Box
              sx={{
                width: "110px",
                height: "50px",
                backgroundColor: "#f48915",
                position: "absolute",
                top: 0,
                left: 0,
                borderRadius: "30px",
                zIndex: -1,
                animation: "right 5s infinite alternate",
              }}
            />
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
              wordSpacing: "5px",
              letterSpacing: "2px",
              fontSize: { xs: "1.25em", sm: "2em" },
            }}
          >
            <Typography
              variant="h5"
              component="span"
              sx={{
                marginRight: "8px",
                fontWeight: "bold",
                mt: 1,
                textShadow: "1px 1px 1px #fa5042",
              }}
            >
              I'm a
            </Typography>

            <TypeAnimation
              sequence={[
                "Full Stack Developer",
                1000,
                "Frontend Developer",
                1000,
                "Backend Developer",
                1000,
                "MERN Stack Developer",
                1000,
              ]}
              wrapper="span"
              speed={70}
              style={{
                fontSize: ".8em",
                display: "inline-block",
              }}
              repeat={Infinity}
            />
          </Box>

          <Social />

          <Button
            component="a"
            href={cvFile}
            download="Suzan-Hamdy-CV.pdf"
            sx={button}
          >
            <Box component="span" sx={{ position: "relative", zIndex: 2 }}>
              Download CV
            </Box>

            <Box component="span" sx={buttonIcon}>
              <LuDownload />
            </Box>
          </Button>
        </Box>

        <Box
          sx={{
            overflow: "hidden",
            borderRadius: "100px",
            bgcolor: "#f48915",
            width: { xs: "100%", sm: "70%", md: "35%" },
            height: { xs: "300px", md: "50vh" },
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Lottie
            animationData={animt}
            loop
            style={{ width: "100%", height: "100%" }}
          />
        </Box>
      </Stack>
    </Container>
  );
};

export default About;
