import React from 'react';
import { Link } from 'react-router';
import { Button } from '@mui/material';
import { profile } from '../../content/profile';
import { getProjectRecord } from '../../content/projects';
import AIIcon from '../AIIcon';
import './heroSection.css';

const evidence = getProjectRecord('ctxsplice');

export default function HeroSection({ profileImage }) {
  return (
    <header className="v1-hero" id="v1-hero">
      <div className="v1-hero-content">
        <p className="v1-eyebrow">{profile.designation} · {profile.location}</p>
        <p className="engineering-name">{profile.name}</p>
        <h1>{profile.headline[0]}<br />{profile.headline[1]}<br /><span>{profile.headline[2]}</span></h1>
        <p className="v1-subtitle">{profile.summary}</p>
        <div className="v1-ai-invitation">
          <Button
            component={Link}
            to="/v1/assistant"
            className="v1-ai-link v1-ai-hero"
            startIcon={<AIIcon />}
            endIcon={<span aria-hidden="true">↗</span>}
          >
            Ask Himanshu AI
          </Button>
          <p>Get to know my experience, projects and engineering approach.</p>
        </div>
        <div className="v1-hero-actions">
          <a className="v1-button primary" href="#v1-work">View case studies</a>
          <a className="v1-button ghost" href="#v1-contact">Contact me</a>
          <Link className="v1-button ghost" to={profile.resume.path}>View resume</Link>
        </div>
        <p className="hero-evidence"><Link to="/v1/projects/ctxsplice">CtxSplice:</Link> {evidence.outcome}</p>
      </div>
      <figure className="v1-hero-portrait torch-portrait" data-torch-portrait>
        <img className="portrait-base" src={profileImage} alt="Himanshu Kumar" width="400" height="500" />
        <img className="portrait-color" src={profileImage} alt="" aria-hidden="true" width="400" height="500" />
        <figcaption>Bring your light here. There’s more in colour.</figcaption>
      </figure>
    </header>
  );
}
