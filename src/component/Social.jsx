

import {
  FaFacebookF,
  FaGithub,
  FaLinkedinIn,
  FaTiktok,
  FaWhatsapp,
} from "react-icons/fa6";

import { CiYoutube } from "react-icons/ci";
import { Box, Link, useTheme } from "@mui/material";

const Social = () => {
  const theme = useTheme();

  const icon = {
    transition: "0.4s",
    borderRadius: "50%",
    padding: "6px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "transparent",
    border: `1px solid ${theme.palette.text.main}`,
    overflow: "hidden",
    fontSize: "1.2em",
    position: "relative",

    "&::before": {
      content: '""',
      position: "absolute",
      width: 0,
      height: 0,
      bottom: 0,
      left: 0,
      background: "linear-gradient(210.41deg, #fa5042 1.14%, #ffa739 100.75%)",
      transition: "0.7s",
      borderRadius: "inherit",
    },

    "&:hover::before": {
      width: "100%",
      height: "100%",
    },
  };

  const iconHover = {
    background: "transparent",
    borderRadius: "50%",
    color: theme.palette.text.main,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    transition: "0.4s",
    zIndex: 1,
    textDecoration: "none",

    "&:hover": {
      transform: "scale(1.2)",
      color: "#fff",
    },
  };

  const socialLinks = [
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/suzan-hamdy-3a5b33305",
      icon: FaLinkedinIn,
    },
    {
      name: "WhatsApp",
      // استخدمي رقمك الدولي بدون الصفر الأول
      url: "https://wa.me/201027379658",
      icon: FaWhatsapp,
    },
    {
      name: "GitHub",
      url: "https://github.com/SuzanHamdy",
      icon: FaGithub,
    },
    {
      name: "Facebook",
      url: "https://www.facebook.com/share/1EpLUvnq66/",
      icon: FaFacebookF,
    },
    {
      name: "TikTok",
      url: "https://www.tiktok.com/@suzanhamdy33",
      icon: FaTiktok,
    },
    {
      name: "YouTube",
      url: "https://youtube.com/@suzanhamdy",
      icon: CiYoutube,
    },
  ];

  return (
    <Box
      sx={{
        display: "flex",
        gap: "15px",
        fontSize: "1.5em",
        flexWrap: "wrap",
        m: "50px 10px",
      }}
    >
      {socialLinks.map((social) => {
        const Icon = social.icon;

        return (
          <Box key={social.name} sx={icon}>
            <Link
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.name}
              sx={iconHover}
            >
              <Icon />
            </Link>
          </Box>
        );
      })}
    </Box>
  );
};

export default Social;
