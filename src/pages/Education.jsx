

import React, { useState } from "react";

import {
  Avatar,
  Box,
  Container,
  Typography,
  useTheme,
  IconButton,
} from "@mui/material";

import { data2 } from "../component/Data2";

import { MdArrowBackIosNew, MdArrowForwardIos } from "react-icons/md";

import { motion } from "framer-motion";

// Define MotionBox outside the component
const MotionBox = motion.create(Box);

const Education = () => {
  const [first, setFirst] = useState(0);

  const theme = useTheme();
  const tLength = data2.length;

  // Prevent errors if data2 is empty
  if (!tLength) {
    return (
      <Container>
        <Typography component="div" align="center">
          No education data available.
        </Typography>
      </Container>
    );
  }

  const currentData = data2[first];

  const handlePrevious = () => {
    setFirst((prev) => (prev === 0 ? tLength - 1 : prev - 1));
  };

  const handleNext = () => {
    setFirst((prev) => (prev === tLength - 1 ? 0 : prev + 1));
  };

  return (
    <Container>
      {/* Section Title */}

      <Typography
        component="h2"
        variant="h5"
        align="center"
        sx={{
          width: "max-content",
          maxWidth: "100%",
          letterSpacing: "2px",
          m: "40px auto",
          fontWeight: "bold",
          fontSize: { xs: "1.8em", sm: "2.8em" },
          transform: "skew(40deg)",
          p: "10px 30px",
          transition: "0.5s",
          WebkitTextStrokeWidth: "1px",
          WebkitTextStrokeColor: theme.palette.text.main,
          border: `1px solid ${theme.palette.text.main}`,
          color: "transparent",
          background:
            "linear-gradient(210.41deg, #fa5042 1.14%, #ffa739 100.75%)",

          "&:hover": {
            transform: "skew(0deg)",
          },
        }}
      >
        Education
      </Typography>

      {/* Education Content */}

      <Box
        key={currentData.id}
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: "center",
          justifyContent: "space-between",
          gap: 4,
          p: { xs: "20px 10px", md: "50px 10px" },
          m: "10px",
        }}
      >
        {/* Education Information */}

        <MotionBox
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ ease: "easeOut", duration: 1 }}
          sx={{
            width: { xs: "100%", md: "55%" },
            minHeight: "350px",
            p: { xs: "20px", md: "40px" },
            lineHeight: "30px",
            position: "relative",
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          <Typography variant="h6" component="h3">
            {currentData.desc}
          </Typography>

          <Typography component="p">{currentData.duration}</Typography>

          <Typography component="p">{currentData.score}</Typography>

          <Typography component="p">{currentData.date}</Typography>

          {/* Navigation Buttons */}

          <Box
            sx={{
              display: "flex",
              gap: 2,
              mt: "auto",
              justifyContent: "flex-end",
            }}
          >
            <IconButton
              onClick={handlePrevious}
              aria-label="Previous education"
              sx={{
                p: 1,
                border: "1px solid #f48915",
                color: theme.palette.text.main,
                transition: "0.3s",

                "&:hover": {
                  transform: "scale(0.9)",
                  bgcolor: "#f48915",
                },
              }}
            >
              <MdArrowBackIosNew />
            </IconButton>

            <IconButton
              onClick={handleNext}
              aria-label="Next education"
              sx={{
                p: 1,
                border: "1px solid #f48915",
                color: theme.palette.text.main,
                transition: "0.3s",

                "&:hover": {
                  transform: "scale(0.9)",
                  bgcolor: "#f48915",
                },
              }}
            >
              <MdArrowForwardIos />
            </IconButton>
          </Box>
        </MotionBox>

        {/* Education Image */}

        <MotionBox
          initial={{ x: 200, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ ease: "easeOut", duration: 1 }}
          sx={{
            position: "relative",
            width: { xs: "100%", md: "40%" },
            maxWidth: "380px",
            height: "350px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {/* First Frame */}

          <Box
            sx={{
              width: { xs: "85%", md: "330px" },
              height: "280px",
              position: "absolute",
              zIndex: 1,
              borderRadius: "4px",
              border: "4px solid #f48915",
              top: 0,
              left: { xs: "0", md: "10px" },
            }}
          />

          {/* Second Frame */}

          <Box
            sx={{
              width: { xs: "85%", md: "330px" },
              height: "270px",
              position: "absolute",
              zIndex: 2,
              borderRadius: "4px",
              background:
                "linear-gradient(210.41deg, #fa5042, #ffa739 100.75%)",
              bottom: "6px",
              right: { xs: 0, md: "10px" },
            }}
          />

          {/* Education Image */}

          <Box
            sx={{
              width: { xs: "85%", md: "330px" },
              height: "280px",
              position: "absolute",
              zIndex: 3,
              top: "30px",
              left: { xs: "10px", md: "30px" },
            }}
          >
            <Avatar
              src={currentData.image}
              alt={currentData.desc}
              variant="square"
              sx={{
                width: "100%",
                height: "100%",
                borderRadius: "4px",
              }}
            />
          </Box>
        </MotionBox>
      </Box>
    </Container>
  );
};

export default Education;
