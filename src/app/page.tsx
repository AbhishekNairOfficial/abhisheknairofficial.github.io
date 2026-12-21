import React from 'react';
import Header from '@/app/organisms/Header';
import Hero from './molecules/Hero';
import { Systems } from './molecules/Systems';
import Experience from './organisms/Experience';
import Work from './organisms/Work';
import Skills from './organisms/Skills';
import NowClients from './organisms/NowClients';
import LetsTalk from './organisms/LetsTalk';
import Footer from './organisms/Footer';

export const dynamic = 'force-static';

const PortfolioPage = () => {
  return (
    <div className="min-h-screen text-foreground">
      <Header />
      <main id="main">
        <Hero />
        <Systems />
        <Experience />
        <Work />
        <Skills />
        <NowClients />
        <LetsTalk />
      </main>
      <Footer />
    </div>
  );
};

export default PortfolioPage;
