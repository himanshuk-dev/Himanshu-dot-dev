import { withDeploymentPath } from "../../common/siteMeta";
import { profile } from "../../content/profile";
import AIIcon from "../AIIcon";
import React from "react";
import { Box, Button, Stack, Typography } from "@mui/material";

const HeroSection = ({ profileImage }) => {
  return (
    <Box component="header" className="v1-hero v1-reveal" id="v1-hero">
      <Box className="v1-hero-content">
        <Typography className="v1-eyebrow" component="p">
          {profile.designation} · {profile.location}
        </Typography>
        <Typography className="engineering-name" component="p">{profile.name}</Typography>
        <Typography component="h1">{profile.headline[0]}<br />{profile.headline[1]}<br /><span>{profile.headline[2]}</span></Typography>
        <Typography className="v1-subtitle" component="p">
          {profile.summary}
        </Typography>
        <Box className="v1-ai-invitation">
          <Button component="a" href={withDeploymentPath("/v1/assistant")} className="v1-ai-link v1-ai-hero" startIcon={<AIIcon />} endIcon={<span aria-hidden="true">↗</span>}>Ask Himanshu AI</Button>
          <Typography component="p">Get to know my experience, projects and engineering approach.</Typography>
        </Box>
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
              component="a"
              href={withDeploymentPath(profile.resume.path)}
              disableElevation
              disableRipple
            >
              View resume
            </Button>
            <Typography className="v1-cta-detail" component="span">
              Print or save as PDF
            </Typography>
          </Box>
        </Stack>
      </Box>
      <Box component="figure" className="v1-hero-portrait torch-portrait" data-torch-portrait>
        <Box component="img" className="portrait-base" src={profileImage} alt="Himanshu Kumar" />
        <Box component="img" className="portrait-color" src={profileImage} alt="" aria-hidden="true" />
        <figcaption>Bring your light here. There’s more in colour.</figcaption>
      </Box>
    </Box>
  );
};

export default HeroSection;
