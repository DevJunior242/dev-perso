import { Box, Typography, IconButton, useTheme } from "@mui/material";
import { tokens } from "../theme";
import { motion } from "motion/react";
import { GitHub, LinkedIn, Facebook, ArrowUpward } from "@mui/icons-material";
import { useEffect, useState } from "react";

export default function Footer() {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const [showScroll, setShowScroll] = useState(false);

  // Affiche le bouton quand on scrolle
  useEffect(() => {
    const handleScroll = () => setShowScroll(window.scrollY > 200);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Remonte en haut de la page
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Box
      sx={{
        mt: 10,
        py: 4,
       bgcolor: 'background.default',
        textAlign: "center",
        position: "relative",
      }}
    >
      {/* Liens sociaux */}
      <Box sx={{ mb: 2 }}>
        <IconButton
          component="a"
          href="https://github.com/DevJunior24"
          target="_blank"
          rel="noopener noreferrer"
          sx={{ mx: 1, color: "inherit" }}
        >
          <GitHub />
        </IconButton>
        <IconButton
          component="a"
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          sx={{ mx: 1, color: "inherit" }}
        >
          <LinkedIn />
        </IconButton>
        <IconButton
          component="a"
          href="https://facebook.com"
          target="_blank"
          rel="noopener noreferrer"
          sx={{ mx: 1, color: "inherit" }}
        >
          <Facebook />
        </IconButton>
      </Box>

      {/* Texte du footer */}
      <Typography variant="body2" sx={{ fontSize: 14 }}>
        © {new Date().getFullYear()} —
        <motion.span
          whileHover={{ scale: 1.1, color: "#007FFF" }}
          style={{ cursor: "pointer" }}
        >
          Elisé Yonli
        </motion.span>
      </Typography>

      {/* Bouton Scroll Top */}
      {showScroll && (
        <motion.div
          onClick={scrollToTop}
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          transition={{ duration: 0.5 }}
          style={{
            position: "fixed",
            bottom: 30,
            right: 30,
            cursor: "pointer",
            zIndex: 1000,
          }}
        >
          <IconButton
            sx={{
              backgroundColor: colors.indigo[400],
              color: "#fff",
              "&:hover": { backgroundColor: colors.indigo[600] },
            }}
          >
            <ArrowUpward />
          </IconButton>
        </motion.div>
      )}
    </Box>
  );
}
