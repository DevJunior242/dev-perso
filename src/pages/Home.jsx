import React from "react";
import { Box } from "@mui/material";
import Topbar from "../Header/Topbar";
import DIAPKA from "../component/DIAPKA";
import About from "../component/About";
import Project from "../component/Project";
import Contact from "../component/Contact";
import Skills from "../component/Skills";
import { tokens } from "../theme";
import { useTheme, Divider } from "@mui/material";
import Footer from "../component/Footer";
 
function Home() {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  return (
    <Box
      sx={{
        bgcolor: "background.default",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
       
      }}
    >
      <Topbar />
      <Box id="diapka">
        <DIAPKA />
      </Box>
      <Box id="about">
        <About />
      </Box>
      <Box id="projects">
        <Project />
      </Box>
      <Box id="skills">
        <Skills />
      </Box>
      <Box id="contact">
        <Contact />
      </Box>
      <Divider/>
      <Footer />
    </Box>
  );
}

export default Home;
