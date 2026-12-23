import { projectRecords } from './projects';
import portfolio from '../static/icons/logo.png';
import homeai from '../static/projects/homeai-showcase.png';
import ctxsplice from '../static/projects/ctxsplice-studio.jpg';
import beyondsnack from '../static/projects/BeyondSnack.webp';
import craftmycard from '../static/projects/craftmycard.png';
import elitekitchenfinds from '../static/projects/EliteKitchenFinds.webp';
import pathos from '../static/projects/Pathos.webp';
import remplr from '../static/projects/Remplr2.webp';
import jobFindr from '../static/projects/Job-findr.webp';
import remplrVeg from '../static/projects/Remplr1.webp';
import currencyConverter from '../static/projects/CurrencyConvertor.webp';
import jeopardy from '../static/projects/Jeopardy.webp';
import pathosBadge from '../static/icons/Pathos-badge.PNG';

// Asset imports live here so the homepage never imports detailed case-study modules.
const images = {
  'portfolio-ai': portfolio,
  homeai, ctxsplice, beyondsnack, craftmycard, elitekitchenfinds, pathos, remplr,
  'Job-Findr': jobFindr,
  'remplr-veg': remplrVeg,
  'currency-converter': currencyConverter,
  jeopardy,
};

export const projectCatalog = projectRecords.map(project => ({
  ...project,
  title: project.cardTitle,
  linkData: project.id,
  image: images[project.id],
  ...(project.id === 'pathos' ? { badge: pathosBadge } : {}),
}));
