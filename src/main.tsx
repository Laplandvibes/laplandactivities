import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import './index.css';
import './shared/perhe.css';
import './shared/uusiIlme/osat.css';
import './components/etusivu.css';
import App from './App.tsx';
import { adoptPrerenderedHead } from './shared/seo/adoptPrerenderedHead';

// Esirenderöity head-tagi väistyy, kun sivu kirjoittaa saman tagin samalla arvolla (ks. tiedoston otsake).
adoptPrerenderedHead();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>,
);
