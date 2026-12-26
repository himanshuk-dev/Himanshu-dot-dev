import React, { useEffect, useState } from "react";
import AIIcon from "./AIIcon";
import "./aiLinks.css";
import { Link, useLocation } from "react-router";
import { withBasePath, withV1BasePath } from "../common/siteMeta";
import Logo from "../static/icons/logo.png";
import { Box, Button, ButtonBase, Link as MuiLink, Typography } from "@mui/material";

const V1_SECTIONS = [
  { id: "v1-work", label: "Work" },
  { id: "v1-skills", label: "Expertise" },
  { id: "v1-timeline", label: "Experience" },
  { id: "v1-leadership", label: "Leadership" },
  { id: "v1-story", label: "About" },
  { id: "v1-contact", label: "Contact" },
];

const V1Nav = () => {
  const [theme, setTheme] = useState("light");
  const location = useLocation();
  const isV1Home = /^\/v1\/?$/.test(location.pathname);

  useEffect(() => {
    let stored;
    try { stored = window.localStorage.getItem("v1-theme"); } catch {}
    const initial = ["light", "dark"].includes(stored) ? stored :
      (window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    setTheme(initial);
    document.documentElement.setAttribute("data-theme", initial);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try { window.localStorage.setItem("v1-theme", next); } catch {}
  };

  return (
    <Box component="nav" className="v1-nav" aria-label="Primary">
      <Box className="v1-nav-left">
        <MuiLink
          component={Link}
          to={`${withV1BasePath("/")}#page-top`}
          underline="none"
          aria-label="Himanshu Kumar home"
          sx={{ display: "inline-flex", alignItems: "center" }}
        >
          <Box
            component="img"
            src={Logo}
            alt="Himanshu Kumar"
            sx={{ width: 80, height: 80 }}
          />
        </MuiLink>
      </Box>
      <Box className="v1-nav-links">
        {V1_SECTIONS.map((section) => (
          <Button
            key={section.id}
            className="v1-nav-link"
            component={Link}
            to={`${isV1Home ? "" : "/v1"}#${section.id}`}
            disableElevation
            disableRipple
            sx={{
              textTransform: "none",
              minWidth: 0,
              fontSize: { xs: "1rem", md: "1.05rem", lg: "1.1rem" },
            }}
          >
            {section.label}
          </Button>
        ))}
      </Box>
      <Box className="v1-nav-actions">
        <Button component={Link} to="/v1/assistant" className="v1-ai-link" startIcon={<AIIcon />}>Ask AI</Button>
        <MuiLink
          className="v1-link-pill"
          aria-label="View archived v0 portfolio"
          component={Link}
          to={withBasePath("/")}
          underline="none"
        >
          v0
        </MuiLink>
        <ButtonBase
          className={`v1-theme-toggle ${theme === "dark" ? "is-dark" : ""}`}
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
          <Box className="v1-theme-track">
            <Box className="v1-theme-thumb" />
          </Box>
          <Typography className="v1-theme-label" component="span">
            {theme === "dark" ? "Light mode" : "Dark mode"}
          </Typography>
        </ButtonBase>
        <Button
          className="v1-button primary"
          component={Link}
          to="/v1#v1-contact"
          disableElevation
          disableRipple
        >
          Contact me
        </Button>
      </Box>
    </Box>
  );
};

export default V1Nav;
