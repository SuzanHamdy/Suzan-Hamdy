
import { Box, Typography, Grid, Container, useTheme } from "@mui/material";
import DivSkill from "../component/DivSkill";

import {
  FaBootstrap,
  FaCss3,
  FaHtml5,
  FaJs,
  FaNodeJs,
  FaReact,
} from "react-icons/fa";

import { SiEjs, SiExpress, SiMongodb, SiMui, SiRedux } from "react-icons/si";

import { RiTailwindCssLine } from "react-icons/ri";

const skills = [
  { name: "HTML", icon: FaHtml5, width: 98 },
  { name: "CSS", icon: FaCss3, width: 95 },
  { name: "Bootstrap", icon: FaBootstrap, width: 96 },
  { name: "Tailwind CSS", icon: RiTailwindCssLine, width: 96 },
  { name: "JavaScript", icon: FaJs, width: 90 },
  { name: "React", icon: FaReact, width: 92 },
  { name: "Redux", icon: SiRedux, width: 88 },
  { name: "Material UI", icon: SiMui, width: 95 },
  { name: "Node JS", icon: FaNodeJs, width: 94 },
  { name: "MongoDB", icon: SiMongodb, width: 98 },
  { name: "Express", icon: SiExpress, width: 88 },
  { name: "EJS", icon: SiEjs, width: 90 },
];

const Skills = () => {
  const theme = useTheme();

  return (
    <Container>
      <Typography
        component="div"
        variant="h4"
        textAlign="center"
        sx={{
          width: "max-content",
          wordSpacing: "5px",
          letterSpacing: "2px",
          m: "40px auto",
          fontFamily: "Arial, sans-serif",
          fontWeight: "bold",
          fontSize: "2.8em",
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
        My Skills
      </Typography>

      <Grid container spacing={1} justifyContent="space-between" sx={{ mt: 4 }}>
        {skills.map((skill) => {
          const Icon = skill.icon;

          return (
            <Grid key={skill.name} sx={{ m: "20px 2px" }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  mb: 1,
                }}
              >
                <Icon
                  style={{
                    width: "30px",
                    fontSize: "25px",
                    animation: "logo-spin 2s linear",
                  }}
                />
                <Typography component="span">{skill.name}</Typography>
              </Box>

              <DivSkill width={skill.width} />
            </Grid>
          );
        })}
      </Grid>
    </Container>
  );
};

export default Skills;
