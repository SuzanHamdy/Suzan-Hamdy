

import { Box, useTheme } from "@mui/material";

const DivSkill = ({ width }) => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        width: { xs: "330px", sm: "350px" },
        height: "15px",
        bgcolor: theme.palette.favColor.cont,
        borderRadius: "10px",
        position: "relative",
      }}
    >
      {/* Progress Bar */}
      <Box
        sx={{
          width: 0,
          height: "15px",
          bgcolor: theme.palette.text.primary,
          position: "absolute",
          top: 0,
          left: 0,
          borderRadius: "10px",
          animation: `fadeInSkill 3s forwards`,
        }}
      >
        {/* Percentage Circle */}
        <Box
          sx={{
            width: "28px",
            height: "28px",
            bgcolor: theme.palette.text.primary,
            borderRadius: "50%",
            border: "2px solid #2C2C2C",
            position: "absolute",
            top: "-5px",
            left: 0,
            animation: "left 3.3s forwards",
            color: theme.palette.bg.main,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "10px",
            padding: "2px",
            boxSizing: "border-box",
          }}
        >
          {width}%
        </Box>
      </Box>
    </Box>
  );
};

export default DivSkill;
