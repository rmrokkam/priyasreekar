import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './LanguageContext';
import TopBar from './TopBar';
import WeddingPage from './wedding/WeddingPage';
import StayPage from './stay/StayPage';
import TravelPage from './travel/TravelPage';

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <TopBar />
        <Routes>
          <Route path="/" element={<WeddingPage />} />
          <Route path="/stay" element={<StayPage />} />
          <Route path="/travel" element={<TravelPage />} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}
