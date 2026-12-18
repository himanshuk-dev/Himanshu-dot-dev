import React from "react";
import { Box, Button, Stack, Typography } from "@mui/material";

const HeroSection = ({ profileImage, onResumeOpen }) => {
  return (
    <Box component="header" className="v1-hero v1-reveal" id="v1-hero">
      <Box className="v1-hero-content">
        <Typography className="v1-eyebrow" component="p">
          Software engineering · Vancouver, Canada
        </Typography>
        <Typography className="engineering-name" component="p">Himanshu Kumar</Typography>
        <Typography component="h1">Intelligent systems.<br />Reliable applications.<br /><span>Better developer experiences.</span></Typography>
        <Typography className="v1-subtitle" component="p">
          I build full-stack applications and AI-enabled systems, bringing together software development, infrastructure and a background in IT operations.
        </Typography>
        <Stack className="v1-hero-actions" direction="row" sx={{ flexWrap: "wrap" }}>
          <Box className="v1-cta-group">
            <Button
              className="v1-button primary v1-cta"
              component="a"
              href="#v1-work"
              disableElevation
              disableRipple
            >
              View case studies
            </Button>
            <Typography className="v1-cta-detail" component="span">
              Software · Applied AI · Infrastructure
            </Typography>
          </Box>
          <Box className="v1-cta-group">
            <Button
              className="v1-button ghost v1-cta"
              component="a"
              href="#v1-contact"
              disableElevation
              disableRipple
            >
              Contact me
            </Button>
            <Typography className="v1-cta-detail" component="span">
              Let’s talk engineering
            </Typography>
          </Box>
          <Box className="v1-cta-group">
            <Button
              type="button"
              className="v1-button ghost v1-cta"
              onClick={onResumeOpen}
              disableElevation
              disableRipple
            >
              View resume
            </Button>
            <Typography className="v1-cta-detail" component="span">
              Preview before opening
            </Typography>
          </Box>
        </Stack>
      </Box>
      <Box className="v1-hero-portrait">
        <Box component="img" src={profileImage} alt="Himanshu Kumar" />
      </Box>
    </Box>
  );
};

export default HeroSection;
