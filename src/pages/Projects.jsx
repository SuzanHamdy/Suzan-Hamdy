

import React from "react";

import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  useTheme,
  Box,
  IconButton,
} from "@mui/material";

import { motion } from "framer-motion";
import { Data } from "../component/Data";
import { FaCode, FaGithub } from "react-icons/fa6";

const MotionCard = motion.create(Card);

const Projects = () => {
  const theme = useTheme();

  return (
    <Container sx={{ py: 5 }}>
      {/* Section Title */}

      <Typography
        component="h2"
        variant="h4"
        align="center"
        gutterBottom
        sx={{
          width: "max-content",
          maxWidth: "100%",
          wordSpacing: "5px",
          letterSpacing: "2px",
          m: "40px auto",
          fontFamily: "Arial, sans-serif",
          fontWeight: "bold",
          fontSize: { xs: "1.8em", sm: "2.8em" },
          transform: "skew(40deg)",
          padding: "10px 30px",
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
        My Projects
      </Typography>

      {/* Projects Grid */}

      <Grid container spacing={4} justifyContent="center">
        {Data.map((project) => (
          <Grid
            key={project.id}
            size={{ xs: 12, sm: 6, md: 4 }}
            sx={{
              display: "flex",
              justifyContent: "center",
            }}
          >
            <MotionCard
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                ease: "easeOut",
                duration: 0.8,
              }}
              sx={{
                overflow: "hidden",
                width: "300px",
                maxWidth: "100%",
                height: "300px",
                borderRadius: "30px",
                border: `1px solid ${theme.palette.favColor.cont}`,
                bgcolor: "transparent",
                position: "relative",

                "&:hover .overlay": {
                  opacity: 1,
                  transform: "scale(1)",
                },
              }}
            >
              {/* Project Image */}

              <Box
                component="img"
                src={project.image}
                alt={project.title}
                loading="lazy"
                sx={{
                  width: "100%",
                  height: "220px",
                  objectFit: "cover",
                  display: "block",
                }}
              />

              {/* Project Details */}

              <CardContent
                sx={{
                  textAlign: "center",
                  p: 1.5,
                }}
              >
                <Typography
                  component="h3"
                  variant="h6"
                  sx={{
                    textShadow: "1px 1px 1px #fa5042",
                    mb: 0.5,
                  }}
                >
                  {project.title}
                </Typography>

                <Typography
                  component="p"
                  variant="body2"
                  sx={{
                    color: theme.palette.text.main,
                  }}
                >
                  {project.desc}
                </Typography>
              </CardContent>

              {/* Hover Overlay */}

              <Box
                className="overlay"
                sx={{
                  position: "absolute",
                  inset: 0,
                  bgcolor: "rgba(0, 0, 0, 0.85)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 2,
                  opacity: 0,
                  transform: "scale(0.8)",
                  transition: "all 0.4s ease",
                }}
              >
                {/* Project Code */}

                <IconButton
                  component="a"
                  href={project.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} source code`}
                  sx={{
                    width: "50px",
                    height: "50px",
                    color: "white",
                    background:
                      "linear-gradient(210.41deg, #fa5042 1.14%, #ffa739 100.75%)",

                    "&:hover": {
                      transform: "scale(1.1)",
                      background:
                        "linear-gradient(210.41deg, #ffa739, #fa5042)",
                    },
                  }}
                >
                  <FaCode />
                </IconButton>

                {/* Live Project */}

                <IconButton
                  component="a"
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title} live project`}
                  sx={{
                    width: "50px",
                    height: "50px",
                    color: "white",
                    background:
                      "linear-gradient(210.41deg, #fa5042 1.14%, #ffa739 100.75%)",

                    "&:hover": {
                      transform: "scale(1.1)",
                      background:
                        "linear-gradient(210.41deg, #ffa739, #fa5042)",
                    },
                  }}
                >
                  <FaGithub />
                </IconButton>
              </Box>
            </MotionCard>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Projects;
